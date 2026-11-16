/**
 * Rich text in import JSON is a string in a small markdown dialect, converted
 * to and from the Lexical JSON the editor stores (src/fields/studioLexical.ts).
 * The AI prompt (src/import/aiPrompt.ts) teaches the same rules:
 *
 * Blocks, separated by a blank line (a line of a different kind also starts
 * a new block):
 *   ## / ### / ####   heading (h2–h4)
 *   - item  * item    bullet list
 *   1. item  1) item  numbered list (starting at the first number)
 *   > text            quote (consecutive lines are kept as line breaks)
 *   anything else     paragraph (its lines are joined with a space)
 *
 * Inline: **bold**, *italic*, ~~strikethrough~~, `code`, [text](url).
 * A backslash before punctuation keeps it literal (\*, \[, \#…).
 */

// Lexical text format bits.
const BOLD = 1
const ITALIC = 2
const STRIKETHROUGH = 4
const CODE = 16
const MARKDOWN_FORMATS = BOLD | ITALIC | STRIKETHROUGH | CODE

const elementBase = { direction: 'ltr', format: '', indent: 0, version: 1 }

const textNode = (text: string, format = 0) => ({
  type: 'text',
  text,
  detail: 0,
  format,
  mode: 'normal',
  style: '',
  version: 1,
})

const linebreakNode = () => ({ type: 'linebreak', version: 1 })

/** URLs a link may point to: web, mail, phone, or a path on the same site. */
const LINK_URL = /^(https?:\/\/\S+|mailto:\S+|tel:\S+|\/\S*|#\S*)$/

const linkNode = (url: string, children: unknown[]) => ({
  ...elementBase,
  type: 'link',
  version: 3,
  // Links off the site open in a new tab; a path on the same site does not.
  fields: { linkType: 'custom', url, newTab: /^https?:\/\//.test(url) },
  children,
})

// ------------------------------------------------------------------ inline

const ESCAPABLE = /[\\`*_{}[\]()#+\-.!>~|]/

/**
 * Where `marker` closes, from `from`. A single `*` skips over `**` pairs, so
 * `*italic with **bold** inside*` closes at the last star.
 */
function findClose(s: string, from: number, marker: string): number {
  for (let i = from; i < s.length; i++) {
    if (s[i] === '\\') {
      i++
      continue
    }
    if (marker === '*' && s.startsWith('**', i)) {
      const end = s.indexOf('**', i + 2)
      if (end === -1) return -1
      i = end + 1
      continue
    }
    if (s.startsWith(marker, i)) return i
  }
  return -1
}

/** Inner text of an emphasis span: not empty and not padded with spaces. */
const isTight = (inner: string) => inner.length > 0 && inner.trim() === inner

/** Inline markdown as Lexical text and link nodes, each carrying `format`. */
function parseInline(s: string, format = 0, inLink = false): unknown[] {
  const nodes: unknown[] = []
  let buffer = ''
  const flush = () => {
    if (buffer) nodes.push(textNode(buffer, format))
    buffer = ''
  }

  for (let i = 0; i < s.length; i++) {
    const ch = s[i]

    if (ch === '\\' && i + 1 < s.length && ESCAPABLE.test(s[i + 1])) {
      buffer += s[++i]
      continue
    }

    if (ch === '`') {
      const end = s.indexOf('`', i + 1)
      if (end > i + 1) {
        flush()
        nodes.push(textNode(s.slice(i + 1, end), format | CODE))
        i = end
        continue
      }
    }

    if (ch === '[' && !inLink) {
      const match = /^\[((?:\\.|[^\]\\])+)\]\(\s*([^\s)]+)\s*\)/.exec(s.slice(i))
      if (match && LINK_URL.test(match[2])) {
        flush()
        nodes.push(linkNode(match[2], parseInline(match[1], format, true)))
        i += match[0].length - 1
        continue
      }
    }

    const spans: [string, number][] = [
      ['**', BOLD],
      ['~~', STRIKETHROUGH],
      ['*', ITALIC],
    ]
    const span = spans.find(([marker]) => s.startsWith(marker, i))
    if (span) {
      const [marker, bit] = span
      const end = findClose(s, i + marker.length, marker)
      const inner = end === -1 ? '' : s.slice(i + marker.length, end)
      if (isTight(inner)) {
        flush()
        nodes.push(...parseInline(inner, format | bit, inLink))
        i = end + marker.length - 1
        continue
      }
      // Not a span: keep the whole marker as text so `**` isn't read as two `*`.
      buffer += marker
      i += marker.length - 1
      continue
    }

    buffer += ch
  }
  flush()
  return nodes
}

// ------------------------------------------------------------------ blocks

const HEADING = /^(#{2,4})\s+(.*)$/
const BULLET = /^[-*]\s+(.*)$/
const NUMBERED = /^(\d{1,9})[.)]\s+(.*)$/
const QUOTE = /^>\s?(.*)$/

type LineKind = 'heading' | 'bullet' | 'numbered' | 'quote' | 'text'

const kindOf = (line: string): LineKind =>
  HEADING.test(line)
    ? 'heading'
    : BULLET.test(line)
      ? 'bullet'
      : NUMBERED.test(line)
        ? 'numbered'
        : QUOTE.test(line)
          ? 'quote'
          : 'text'

const listNode = (listType: 'bullet' | 'number', items: string[], start = 1) => ({
  ...elementBase,
  type: 'list',
  listType,
  tag: listType === 'bullet' ? 'ul' : 'ol',
  start,
  children: items.map((item, index) => ({
    ...elementBase,
    type: 'listitem',
    value: start + index,
    children: parseInline(item),
  })),
})

/** One run of same-kind lines (a heading is always a run of one) as a Lexical node. */
function blockNode(kind: LineKind, lines: string[]): unknown {
  switch (kind) {
    case 'heading': {
      const [, hashes, text] = HEADING.exec(lines[0])!
      return { ...elementBase, type: 'heading', tag: `h${hashes.length}`, children: parseInline(text) }
    }
    case 'bullet':
      return listNode(
        'bullet',
        lines.map((line) => BULLET.exec(line)![1]),
      )
    case 'numbered':
      return listNode(
        'number',
        lines.map((line) => NUMBERED.exec(line)![2]),
        Number(NUMBERED.exec(lines[0])![1]),
      )
    case 'quote':
      return {
        ...elementBase,
        type: 'quote',
        children: lines.flatMap((line, index) => [
          ...(index ? [linebreakNode()] : []),
          ...parseInline(QUOTE.exec(line)![1]),
        ]),
      }
    case 'text':
      return { ...elementBase, type: 'paragraph', textFormat: 0, children: parseInline(lines.join(' ')) }
  }
}

/** A markdown string (the rules above) as Lexical rich text. */
export function stringToLexical(value: string) {
  const children: unknown[] = []
  for (const chunk of value.replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    let run: { kind: LineKind; lines: string[] } | null = null
    for (const line of chunk.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const kind = kindOf(line)
      if (run && run.kind === kind && kind !== 'heading') {
        run.lines.push(line)
        continue
      }
      if (run) children.push(blockNode(run.kind, run.lines))
      run = { kind, lines: [line] }
    }
    if (run) children.push(blockNode(run.kind, run.lines))
  }
  return { root: { ...elementBase, type: 'root', children } }
}

// ------------------------------------------------------------------ reading

type LexicalNode = {
  type?: string
  tag?: string
  text?: string
  format?: number | string
  style?: string
  indent?: number
  listType?: string
  start?: number
  fields?: { linkType?: string; url?: string }
  children?: LexicalNode[]
  $?: unknown
}

/** Plain text with markdown's special characters escaped, so it reads back unchanged. */
const escapeText = (text: string) => text.replace(/[\\`*[\]~]/g, '\\$&')

/** A line-start character that would read back as a heading, list or quote, escaped. */
const escapeLineStart = (line: string) => line.replace(/^(#|-|>|\d+(?=[.)]\s))/, '\\$1')

/**
 * Inline nodes as markdown, or null when they hold something the dialect
 * can't express (underline, text colours or sizes, internal links, images…).
 * `breaks` is what a line break becomes; null means none are allowed.
 */
function inlineToString(nodes: LexicalNode[] | undefined, breaks: string | null = null): string | null {
  let out = ''
  for (const node of nodes ?? []) {
    if (node.type === 'text') {
      const format = typeof node.format === 'number' ? node.format : 0
      if (format & ~MARKDOWN_FORMATS || node.style || node.$) return null
      const text = node.text ?? ''
      if (!text) continue
      let md = format & CODE ? (text.includes('`') ? null : `\`${text}\``) : escapeText(text)
      if (md === null) return null
      // Markers must hug the text, so spaces stay outside them.
      const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(md)!
      if (!core) {
        out += md
        continue
      }
      md = core
      if (format & ITALIC) md = `*${md}*`
      if (format & STRIKETHROUGH) md = `~~${md}~~`
      if (format & BOLD) md = `**${md}**`
      out += lead + md + trail
    } else if (node.type === 'link' && node.fields?.linkType !== 'internal' && node.fields?.url) {
      const label = inlineToString(node.children)
      if (label === null || !LINK_URL.test(node.fields.url)) return null
      out += `[${label}](${node.fields.url})`
    } else if (node.type === 'linebreak' && breaks !== null) {
      out += breaks
    } else {
      return null
    }
  }
  return out
}

/** A block's own layout (alignment, indent) that the dialect can't express. */
const hasLayout = (node: LexicalNode) => Boolean(node.format) || Boolean(node.indent)

/**
 * Rich text as the markdown string `stringToLexical` reads, when everything in
 * it fits the dialect. Anything richer (underline, colours, alignment, images,
 * internal links, nested lists) returns null: the caller keeps the raw Lexical
 * object, which an import passes through untouched, so an edit never flattens
 * formatting.
 */
export function lexicalToString(value: unknown): string | null {
  const root = (value as { root?: LexicalNode } | null)?.root
  if (!root?.children) return null
  const parts: string[] = []
  for (const node of root.children) {
    if (hasLayout(node)) return null
    if (node.type === 'paragraph') {
      const text = inlineToString(node.children)
      if (text === null) return null
      if (text.trim()) parts.push(escapeLineStart(text))
    } else if (node.type === 'heading' && /^h[2-4]$/.test(node.tag ?? '')) {
      const text = inlineToString(node.children)
      if (text === null) return null
      parts.push(`${'#'.repeat(Number(node.tag?.[1]))} ${text}`)
    } else if (node.type === 'list' && (node.listType === 'bullet' || node.listType === 'number')) {
      const start = node.listType === 'number' ? (node.start ?? 1) : 0
      const items: string[] = []
      for (const [index, item] of (node.children ?? []).entries()) {
        if (hasLayout(item)) return null
        const text = inlineToString(item.children)
        if (text === null) return null
        items.push(node.listType === 'bullet' ? `- ${text}` : `${start + index}. ${text}`)
      }
      if (items.length) parts.push(items.join('\n'))
    } else if (node.type === 'quote') {
      const text = inlineToString(node.children, '\n')
      if (text === null) return null
      if (text.trim()) parts.push(text.split('\n').map((line) => `> ${line}`).join('\n'))
    } else {
      return null
    }
  }
  return parts.join('\n\n')
}
