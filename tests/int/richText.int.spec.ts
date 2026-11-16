import { describe, expect, it } from 'vitest'

import { lexicalToString, stringToLexical } from '@/import/richText'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blocks = (md: string): any[] => stringToLexical(md).root.children

describe('rich text import', () => {
  it('reads links and inline formatting', () => {
    const [p] = blocks('Read **the [full guide](https://example.com/guide)** or *ask* `us`.')
    expect(p.type).toBe('paragraph')
    expect(p.children[0]).toMatchObject({ type: 'text', text: 'Read ', format: 0 })
    expect(p.children[1]).toMatchObject({ type: 'text', text: 'the ', format: 1 })
    expect(p.children[2]).toMatchObject({
      type: 'link',
      fields: { linkType: 'custom', url: 'https://example.com/guide', newTab: true },
      children: [{ type: 'text', text: 'full guide', format: 1 }],
    })
    expect(p.children[4]).toMatchObject({ text: 'ask', format: 2 })
    expect(p.children[6]).toMatchObject({ text: 'us', format: 16 })
  })

  it('keeps same-site links in the tab and rejects unsafe URLs', () => {
    expect(blocks('[Book](/book)')[0].children[0].fields).toMatchObject({ url: '/book', newTab: false })
    expect(blocks('[x](javascript:alert(1))')[0].children[0]).toMatchObject({ type: 'text' })
  })

  it('reads headings, lists and quotes, even without blank lines between them', () => {
    const out = blocks('## Steps\n3. Warm up\n4. Run\n- tip\n> one\n> two\nAfter.')
    expect(out.map((n) => n.type)).toEqual(['heading', 'list', 'list', 'quote', 'paragraph'])
    expect(out[1]).toMatchObject({ listType: 'number', tag: 'ol', start: 3 })
    expect(out[1].children[1]).toMatchObject({ value: 4 })
    expect(out[3].children.map((n: { type: string }) => n.type)).toEqual(['text', 'linebreak', 'text'])
  })

  it('leaves stray markers and escapes as text', () => {
    expect(blocks('5 * 3 * 2 and \\*not italic\\*')[0].children).toEqual([
      expect.objectContaining({ text: '5 * 3 * 2 and *not italic*', format: 0 }),
    ])
  })

  it('round-trips through lexicalToString', () => {
    const md = [
      '## A *styled* heading',
      'Text with **bold**, ~~gone~~, `code` and a [link](https://example.com).',
      '- one\n- two',
      '2. second\n3. third',
      '> quoted\n> lines',
      '\\# not a heading, \\[not a link\\]',
    ].join('\n\n')
    expect(lexicalToString(stringToLexical(md))).toBe(md)
  })

  it('keeps raw Lexical for what markdown cannot express', () => {
    const underline = { root: { children: [{ type: 'paragraph', children: [{ type: 'text', text: 'u', format: 8 }] }] } }
    const centered = { root: { children: [{ type: 'paragraph', format: 'center', children: [] }] } }
    expect(lexicalToString(underline)).toBeNull()
    expect(lexicalToString(centered)).toBeNull()
  })
})
