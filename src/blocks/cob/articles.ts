import type { Block, Field } from 'payload'

import {
  button,
  image,
  longText,
  metaFields,
  richText,
  tenantBlock,
  text,
} from '../articleFields'

/**
 * COB Website's article blocks, built from the "COB articles" board of the
 * Figma `components` file. One block per Figma variant, so the picker shows
 * exactly what the editor gets. Slugs start `cob` (not `cobPg`, which is the
 * page set in ./pages.ts). Styling is the `cob-art-*` part of
 * src/render/assets/cob.css.
 */
const cobBlock = (block: {
  slug: string
  group: string
  variant: string
  fields: Field[]
  hints?: Record<string, string>
}) => tenantBlock({ tenant: 'cob', thumbDir: 'cob', ...block })

// ---- Text Editor (Figma "Body Text") ----

const textEditor: Block[] = [
  cobBlock({
    slug: 'cobBodySingle',
    group: 'Text Editor',
    variant: 'Single Column',
    fields: [richText('body', 'Text', true)],
  }),
  cobBlock({
    slug: 'cobBodyLead',
    group: 'Text Editor',
    variant: 'Lead Paragraph',
    fields: [richText('lead', 'Lead paragraph'), richText('body', 'Text')],
  }),
  cobBlock({
    slug: 'cobBodyHeading',
    group: 'Text Editor',
    variant: 'With Heading',
    fields: [text('heading'), richText('body', 'Text')],
  }),
  cobBlock({
    slug: 'cobBodyTwoCol',
    group: 'Text Editor',
    variant: 'Two Columns',
    fields: [richText('body', 'Left column'), richText('body2', 'Right column')],
    hints: { body: 'First column text goes here' },
  }),
  cobBlock({
    slug: 'cobBodyThreeCol',
    group: 'Text Editor',
    variant: 'Three Columns',
    fields: [
      richText('body', 'Left column'),
      richText('body2', 'Middle column'),
      richText('body3', 'Right column'),
    ],
    hints: {
      body: 'First column text goes here',
      body3: 'Third column text goes here',
    },
  }),
  cobBlock({
    slug: 'cobBodyCallout',
    group: 'Text Editor',
    variant: 'With Callout',
    fields: [
      richText('body', 'Text before the callout'),
      text('calloutLabel', 'Callout label'),
      richText('callout', 'Callout'),
      richText('bodyAfter', 'Text after the callout'),
    ],
    hints: { body: 'Body text before the callout goes here' },
  }),
  cobBlock({
    slug: 'cobBodySidebar',
    group: 'Text Editor',
    variant: 'With Sidebar',
    fields: [
      richText('body', 'Text'),
      text('sideLabel', 'Sidebar label'),
      richText('side', 'Sidebar'),
    ],
    hints: { sideLabel: 'Label, e.g. COB Insight' },
  }),
  cobBlock({
    slug: 'cobBodyImage',
    group: 'Text Editor',
    variant: 'With Inline Image',
    fields: [
      richText('body', 'Text before the image'),
      image('image'),
      richText('side', 'Text beside the image'),
      text('caption'),
      richText('bodyAfter', 'Text after the image'),
    ],
    hints: {
      body: 'Body text before the image goes here',
      side: 'Text that sits beside the image goes here',
    },
  }),
  cobBlock({
    slug: 'cobBodyDropCap',
    group: 'Text Editor',
    variant: 'Drop Cap',
    fields: [richText('body', 'Text', true)],
    hints: { body: 'Body text goes here; its first letter is drawn large' },
  }),
]

// ---- Hero ----

const heroText = [text('eyebrow'), text('title', undefined, true), longText('subtitle')]

const hero: Block[] = [
  cobBlock({
    slug: 'cobHeroImage',
    group: 'Hero',
    variant: 'Image Background',
    fields: [...heroText, image('bgImage', 'Background image'), ...metaFields],
  }),
  cobBlock({
    slug: 'cobHeroSplit',
    group: 'Hero',
    variant: 'Split, Image Right',
    fields: [...heroText, image('image'), ...metaFields],
  }),
  cobBlock({
    slug: 'cobHeroText',
    group: 'Hero',
    variant: 'Centered Text',
    fields: [...heroText, ...metaFields],
  }),
]

// ---- Blockquote ----

const quoteFields = [longText('quote', undefined, true), text('attribution')]

const blockquote: Block[] = [
  cobBlock({ slug: 'cobQuoteSimple', group: 'Blockquote', variant: 'Left Border', fields: quoteFields }),
  cobBlock({ slug: 'cobQuotePull', group: 'Blockquote', variant: 'Centered', fields: quoteFields }),
  cobBlock({ slug: 'cobQuoteBox', group: 'Blockquote', variant: 'Boxed', fields: quoteFields }),
]

// ---- Image Block ----

const imageWithText = [image('image'), text('heading'), longText('text')]

const imageTextHints = {
  heading: 'Supporting headline goes here',
  text: 'Text that gives context for the image',
}

const imageBlock: Block[] = [
  cobBlock({
    slug: 'cobImageFull',
    group: 'Image Block',
    variant: 'Single Image',
    fields: [image('image'), text('caption')],
  }),
  cobBlock({
    slug: 'cobImageTwoUp',
    group: 'Image Block',
    variant: 'Two Images',
    fields: [image('image', 'First image'), image('image2', 'Second image'), text('caption')],
  }),
  cobBlock({
    slug: 'cobImageText',
    group: 'Image Block',
    variant: 'With Text, Image Left',
    fields: imageWithText,
    hints: imageTextHints,
  }),
  cobBlock({
    slug: 'cobTextImage',
    group: 'Image Block',
    variant: 'With Text, Image Right',
    fields: imageWithText,
    hints: imageTextHints,
  }),
]

// ---- Section Header ----

const sectionHeader: Block[] = [
  cobBlock({
    slug: 'cobHeaderLarge',
    group: 'Section Header',
    variant: 'Section Heading',
    fields: [text('heading', undefined, true), longText('subheading')],
  }),
  cobBlock({
    slug: 'cobHeaderMedium',
    group: 'Section Header',
    variant: 'Subsection Heading',
    fields: [text('heading', undefined, true), longText('subheading')],
    hints: {
      heading: 'Subsection heading goes here',
      subheading: 'Optional supporting text for this subsection',
    },
  }),
  cobBlock({
    slug: 'cobHeaderSmall',
    group: 'Section Header',
    variant: 'Minor Heading',
    fields: [text('heading', undefined, true)],
    hints: { heading: 'Minor heading goes here' },
  }),
  cobBlock({
    slug: 'cobHeaderLabel',
    group: 'Section Header',
    variant: 'With Label',
    fields: [text('label'), text('heading', undefined, true)],
  }),
]

// ---- Call to Action ----

const callToAction: Block[] = [
  cobBlock({
    slug: 'cobCtaBanner',
    group: 'Call to Action',
    variant: 'Box',
    fields: [
      text('heading', undefined, true),
      longText('text'),
      button('primaryButton', 'Primary button'),
      button('secondaryButton', 'Secondary button'),
    ],
    hints: {
      heading: 'e.g. Ready to improve your revenue cycle?',
      text: 'A sentence or two encouraging the reader to act',
    },
  }),
  cobBlock({
    slug: 'cobCtaInline',
    group: 'Call to Action',
    variant: 'Strip',
    fields: [text('heading', undefined, true), longText('text'), button('button', 'Button')],
    hints: {
      heading: 'e.g. Enjoyed this article?',
      text: 'One short line, e.g. Share it with your network',
    },
  }),
  cobBlock({
    slug: 'cobCtaMinimal',
    group: 'Call to Action',
    variant: 'Continue Reading',
    fields: [text('label'), button('link', 'Link')],
    hints: { label: 'e.g. Continue Reading', 'link.label': 'e.g. Next: the next article title' },
  }),
]

// ---- List ----

const listFields: Field[] = [
  {
    name: 'items',
    type: 'array',
    labels: { singular: 'Item', plural: 'Items' },
    fields: [text('text', undefined, true)],
  },
]

const list: Block[] = [
  cobBlock({ slug: 'cobListBullets', group: 'List', variant: 'Bullets', fields: listFields }),
  cobBlock({ slug: 'cobListNumbered', group: 'List', variant: 'Numbered', fields: listFields }),
  cobBlock({ slug: 'cobListChecklist', group: 'List', variant: 'Checklist', fields: listFields }),
]

// ---- Divider ----

const divider: Block[] = [
  cobBlock({ slug: 'cobDividerDots', group: 'Divider', variant: 'Dots', fields: [] }),
  cobBlock({ slug: 'cobDividerLine', group: 'Divider', variant: 'Line', fields: [] }),
  cobBlock({ slug: 'cobDividerAccent', group: 'Divider', variant: 'Line with Diamond', fields: [] }),
]

// ---- Author Card ----

const authorCard: Block[] = [
  cobBlock({
    slug: 'cobAuthorRow',
    group: 'Author Card',
    variant: 'Inline',
    fields: [image('avatar'), text('label'), text('name', undefined, true), longText('bio')],
    hints: { label: 'Label above the name, e.g. Written by' },
  }),
  cobBlock({
    slug: 'cobAuthorCard',
    group: 'Author Card',
    variant: 'Centered Card',
    fields: [image('avatar'), text('name', undefined, true), longText('bio')],
  }),
]

// ---- Related Articles ----

const relatedHints = { heading: 'Heading, e.g. Related Articles' }

const relatedArticles: Block[] = [
  cobBlock({
    slug: 'cobRelGrid',
    group: 'Related Articles',
    variant: 'Card Grid',
    fields: [
      text('heading'),
      {
        name: 'items',
        type: 'array',
        labels: { singular: 'Article', plural: 'Articles' },
        fields: [
          image('image'),
          text('category'),
          text('title', undefined, true),
          longText('excerpt'),
          text('readTime', 'Read time'),
          text('href', 'Link'),
        ],
      },
    ],
    hints: relatedHints,
  }),
  cobBlock({
    slug: 'cobRelList',
    group: 'Related Articles',
    variant: 'Thumbnail List',
    fields: [
      text('heading'),
      {
        name: 'items',
        type: 'array',
        labels: { singular: 'Article', plural: 'Articles' },
        fields: [
          image('image'),
          text('title', undefined, true),
          longText('description'),
          text('readTime', 'Read time'),
          text('href', 'Link'),
        ],
      },
    ],
    hints: relatedHints,
  }),
]

/** All 36, in the order the picker lists them. */
export const COB_ARTICLE_BLOCKS: Block[] = [
  ...textEditor,
  ...hero,
  ...blockquote,
  ...imageBlock,
  ...sectionHeader,
  ...callToAction,
  ...list,
  ...divider,
  ...authorCard,
  ...relatedArticles,
]
