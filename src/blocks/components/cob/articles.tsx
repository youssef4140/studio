import React from 'react'

import type { TextEditor } from '@/payload-types'
import { RichText } from '@/render/RichText'
import type { PageBlock } from '@/render/types'

import { articleParts } from '../articleParts'

/**
 * COB Website's article blocks (configs in src/blocks/cob/articles.ts). One
 * component per Figma component, switching on the variant's slug. Inner
 * content only — the shared <Block> wrapper owns the outer <section>. All
 * styling is the `cob-art-*` part of src/render/assets/cob.css.
 */

type ArticleBlock = NonNullable<TextEditor['layout']>[number]

/** The block with this slug, as generated in payload-types. */
type CobBlock<T extends ArticleBlock['blockType']> = Extract<ArticleBlock, { blockType: T }>

const { Media, Background, Button, Meta } = articleParts('cob-art')

/** One rich text field, in the tenant's prose styles. Nothing when it is empty. */
function Prose({ data, className }: { data: unknown; className?: string }): React.ReactNode {
  const content = RichText({ data })
  if (!content) return null
  return <div className={className ? `cob-art-prose ${className}` : 'cob-art-prose'}>{content}</div>
}

/** The block's outer shell: the `cob-art` root plus a content column. */
function Shell({
  variant,
  wrap,
  children,
}: {
  variant: string
  wrap?: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div className={`cob-art ${variant}`}>
      <div className={wrap ? `cob-art-wrap ${wrap}` : 'cob-art-wrap'}>{children}</div>
    </div>
  )
}

// ---- Text Editor ----

type BodyBlock = CobBlock<
  | 'cobBodySingle'
  | 'cobBodyLead'
  | 'cobBodyHeading'
  | 'cobBodyTwoCol'
  | 'cobBodyThreeCol'
  | 'cobBodyCallout'
  | 'cobBodySidebar'
  | 'cobBodyImage'
  | 'cobBodyDropCap'
>

function BodyText({ block }: { block: BodyBlock }): React.ReactElement {
  switch (block.blockType) {
    case 'cobBodyLead':
      return (
        <Shell variant="cob-art-body cob-art-body--lead" wrap="cob-art-body__stack">
          <Prose data={block.lead} className="cob-art-body__lead" />
          <Prose data={block.body} />
        </Shell>
      )
    case 'cobBodyHeading':
      return (
        <Shell variant="cob-art-body cob-art-body--heading" wrap="cob-art-body__stack">
          {block.heading ? (
            <div className="cob-art-body__head">
              <h2 className="cob-art-body__heading">{block.heading}</h2>
              <span className="cob-art-rule" aria-hidden="true" />
            </div>
          ) : null}
          <Prose data={block.body} />
        </Shell>
      )
    case 'cobBodyTwoCol':
      return (
        <Shell variant="cob-art-body cob-art-body--cols" wrap="cob-art-body__columns">
          <Prose data={block.body} className="cob-art-body__column" />
          <Prose data={block.body2} className="cob-art-body__column" />
        </Shell>
      )
    case 'cobBodyThreeCol':
      return (
        <Shell variant="cob-art-body cob-art-body--cols" wrap="cob-art-body__columns">
          <Prose data={block.body} className="cob-art-body__column" />
          <Prose data={block.body2} className="cob-art-body__column" />
          <Prose data={block.body3} className="cob-art-body__column" />
        </Shell>
      )
    case 'cobBodyCallout':
      return (
        <Shell variant="cob-art-body cob-art-body--callout" wrap="cob-art-body__stack">
          <Prose data={block.body} />
          {block.calloutLabel || block.callout ? (
            <aside className="cob-art-body__callout">
              {block.calloutLabel ? (
                <p className="cob-art-label">{block.calloutLabel}</p>
              ) : null}
              <Prose data={block.callout} />
            </aside>
          ) : null}
          <Prose data={block.bodyAfter} />
        </Shell>
      )
    case 'cobBodySidebar':
      return (
        <Shell variant="cob-art-body cob-art-body--sidebar" wrap="cob-art-body__columns">
          <Prose data={block.body} className="cob-art-body__main" />
          {block.sideLabel || block.side ? (
            <aside className="cob-art-body__side">
              {block.sideLabel ? <p className="cob-art-label">{block.sideLabel}</p> : null}
              <Prose data={block.side} />
            </aside>
          ) : null}
        </Shell>
      )
    case 'cobBodyImage':
      return (
        <Shell variant="cob-art-body cob-art-body--image" wrap="cob-art-body__stack">
          <Prose data={block.body} />
          <figure className="cob-art-body__figure">
            <Media image={block.image} className="cob-art-body__media" />
            <div className="cob-art-body__beside">
              <Prose data={block.side} />
              {block.caption ? (
                <figcaption className="cob-art-caption">{block.caption}</figcaption>
              ) : null}
            </div>
          </figure>
          <Prose data={block.bodyAfter} />
        </Shell>
      )
    case 'cobBodyDropCap':
      return (
        <Shell variant="cob-art-body cob-art-body--drop-cap">
          <Prose data={block.body} />
        </Shell>
      )
    default:
      return (
        <Shell variant="cob-art-body">
          <Prose data={block.body} />
        </Shell>
      )
  }
}

// ---- Hero ----

type HeroBlock = CobBlock<'cobHeroImage' | 'cobHeroSplit' | 'cobHeroText'>

function Hero({ block }: { block: HeroBlock }): React.ReactElement {
  const eyebrow = block.eyebrow ? <p className="cob-art-eyebrow">{block.eyebrow}</p> : null
  const title = <h1 className="cob-art-hero__title">{block.title}</h1>
  const subtitle = block.subtitle ? (
    <p className="cob-art-hero__subtitle">{block.subtitle}</p>
  ) : null
  const meta = <Meta author={block.author} date={block.date} readTime={block.readTime} />

  if (block.blockType === 'cobHeroImage') {
    return (
      <Shell variant="cob-art-hero cob-art-hero--image">
        <div className="cob-art-hero__panel cob-art-dark">
          <Background image={block.bgImage} />
          <div className="cob-art-hero__stack">
            {eyebrow}
            {title}
            {subtitle}
            {meta}
          </div>
        </div>
      </Shell>
    )
  }

  if (block.blockType === 'cobHeroSplit') {
    return (
      <Shell variant="cob-art-hero cob-art-hero--split">
        <div className="cob-art-hero__panel cob-art-hero__columns">
          <div className="cob-art-hero__content">
            {eyebrow}
            {title}
            {subtitle}
            {meta}
          </div>
          <Media image={block.image} className="cob-art-hero__media" />
        </div>
      </Shell>
    )
  }

  return (
    <Shell variant="cob-art-hero cob-art-hero--text">
      <div className="cob-art-hero__panel cob-art-hero__stack">
        {eyebrow}
        {title}
        {subtitle}
        <span className="cob-art-rule" aria-hidden="true" />
        {meta}
      </div>
    </Shell>
  )
}

// ---- Blockquote ----

type QuoteBlock = CobBlock<'cobQuoteSimple' | 'cobQuotePull' | 'cobQuoteBox'>

const QUOTE_VARIANT = {
  cobQuoteSimple: 'simple',
  cobQuotePull: 'pull',
  cobQuoteBox: 'box',
} as const

function Blockquote({ block }: { block: QuoteBlock }): React.ReactElement {
  const variant = QUOTE_VARIANT[block.blockType]
  const pull = variant === 'pull'
  return (
    <Shell variant={`cob-art-quote cob-art-quote--${variant}`}>
      <figure className="cob-art-quote__body">
        {pull ? (
          <span className="cob-art-quote__mark" aria-hidden="true">
            &quot;
          </span>
        ) : null}
        <blockquote className="cob-art-quote__text">
          {pull ? block.quote : `“${block.quote}”`}
        </blockquote>
        {pull ? <span className="cob-art-rule" aria-hidden="true" /> : null}
        {block.attribution ? (
          <figcaption className="cob-art-quote__attribution">
            {pull ? block.attribution : `— ${block.attribution}`}
          </figcaption>
        ) : null}
      </figure>
    </Shell>
  )
}

// ---- Image Block ----

type ImageBlockData = CobBlock<'cobImageFull' | 'cobImageTwoUp' | 'cobImageText' | 'cobTextImage'>

function ImageBlock({ block }: { block: ImageBlockData }): React.ReactElement {
  if (block.blockType === 'cobImageText' || block.blockType === 'cobTextImage') {
    const side = block.blockType === 'cobTextImage' ? ' cob-art-image--image-right' : ''
    return (
      <Shell variant={`cob-art-image cob-art-image--text${side}`} wrap="cob-art-image__columns">
        <Media image={block.image} className="cob-art-image__media" />
        <div className="cob-art-image__content">
          {block.heading ? <h3 className="cob-art-image__heading">{block.heading}</h3> : null}
          {block.text ? <p className="cob-art-image__text">{block.text}</p> : null}
        </div>
      </Shell>
    )
  }

  return (
    <div className="cob-art cob-art-image">
      <figure className="cob-art-wrap cob-art-image__figure">
        {block.blockType === 'cobImageTwoUp' ? (
          <div className="cob-art-image__pair">
            <Media image={block.image} className="cob-art-image__half" />
            <Media image={block.image2} className="cob-art-image__half" />
          </div>
        ) : (
          <Media image={block.image} className="cob-art-image__full" />
        )}
        {block.caption ? <figcaption className="cob-art-caption">{block.caption}</figcaption> : null}
      </figure>
    </div>
  )
}

// ---- Section Header ----

type HeaderBlock = CobBlock<
  'cobHeaderLarge' | 'cobHeaderMedium' | 'cobHeaderSmall' | 'cobHeaderLabel'
>

function SectionHeader({ block }: { block: HeaderBlock }): React.ReactElement {
  switch (block.blockType) {
    case 'cobHeaderMedium':
      return (
        <Shell variant="cob-art-header cob-art-header--medium">
          <h3 className="cob-art-header__heading">{block.heading}</h3>
          {block.subheading ? <p className="cob-art-header__sub">{block.subheading}</p> : null}
        </Shell>
      )
    case 'cobHeaderSmall':
      return (
        <Shell variant="cob-art-header cob-art-header--small">
          <h4 className="cob-art-header__heading">{block.heading}</h4>
        </Shell>
      )
    case 'cobHeaderLabel':
      return (
        <Shell variant="cob-art-header cob-art-header--label">
          {block.label ? <p className="cob-art-label">{block.label}</p> : null}
          <h2 className="cob-art-header__heading">{block.heading}</h2>
        </Shell>
      )
    default:
      return (
        <Shell variant="cob-art-header cob-art-header--large">
          <h2 className="cob-art-header__heading">{block.heading}</h2>
          {block.subheading ? <p className="cob-art-header__sub">{block.subheading}</p> : null}
        </Shell>
      )
  }
}

// ---- Call to Action ----

type CtaBlock = CobBlock<'cobCtaBanner' | 'cobCtaInline' | 'cobCtaMinimal'>

function CallToAction({ block }: { block: CtaBlock }): React.ReactElement {
  if (block.blockType === 'cobCtaBanner') {
    return (
      <Shell variant="cob-art-cta cob-art-cta--banner">
        <div className="cob-art-cta__box">
          <h2 className="cob-art-cta__heading">{block.heading}</h2>
          {block.text ? <p className="cob-art-cta__text">{block.text}</p> : null}
          {block.primaryButton?.label || block.secondaryButton?.label ? (
            <div className="cob-art-cta__buttons">
              <Button button={block.primaryButton} />
              <Button
                button={block.secondaryButton}
                className="cob-art-button cob-art-button--outline"
              />
            </div>
          ) : null}
        </div>
      </Shell>
    )
  }

  if (block.blockType === 'cobCtaInline') {
    return (
      <Shell variant="cob-art-cta cob-art-cta--inline">
        <div className="cob-art-cta__row">
          <div className="cob-art-cta__content">
            <h2 className="cob-art-cta__heading">{block.heading}</h2>
            {block.text ? <p className="cob-art-cta__text">{block.text}</p> : null}
          </div>
          <Button button={block.button} />
        </div>
      </Shell>
    )
  }

  return (
    <Shell variant="cob-art-cta cob-art-cta--minimal" wrap="cob-art-cta__stack">
      <span className="cob-art-cta__rule" aria-hidden="true" />
      {block.label ? <p className="cob-art-cta__label">{block.label}</p> : null}
      <Button button={block.link} className="cob-art-cta__link" />
    </Shell>
  )
}

// ---- List ----

type ListBlock = CobBlock<'cobListBullets' | 'cobListNumbered' | 'cobListChecklist'>

const LIST_VARIANT = {
  cobListBullets: 'bullets',
  cobListNumbered: 'numbered',
  cobListChecklist: 'checklist',
} as const

function List({ block }: { block: ListBlock }): React.ReactElement {
  const Tag = block.blockType === 'cobListNumbered' ? 'ol' : 'ul'
  return (
    <Shell variant={`cob-art-list cob-art-list--${LIST_VARIANT[block.blockType]}`}>
      <Tag className="cob-art-list__items">
        {(block.items ?? []).map((item, index) => (
          <li className="cob-art-list__item" key={item.id ?? index}>
            {item.text}
          </li>
        ))}
      </Tag>
    </Shell>
  )
}

// ---- Divider ----

type DividerBlock = CobBlock<'cobDividerDots' | 'cobDividerLine' | 'cobDividerAccent'>

function Divider({ block }: { block: DividerBlock }): React.ReactElement {
  if (block.blockType === 'cobDividerDots') {
    return (
      <div className="cob-art cob-art-divider cob-art-divider--dots" role="separator">
        <span />
        <span />
        <span />
      </div>
    )
  }
  if (block.blockType === 'cobDividerAccent') {
    return (
      <div className="cob-art cob-art-divider cob-art-divider--accent" role="separator">
        <div className="cob-art-wrap cob-art-divider__accent">
          <span className="cob-art-divider__line" />
          <span className="cob-art-divider__mark" />
          <span className="cob-art-divider__line" />
        </div>
      </div>
    )
  }
  return (
    <div className="cob-art cob-art-divider cob-art-divider--line" role="separator">
      <div className="cob-art-wrap">
        <span className="cob-art-divider__line" />
      </div>
    </div>
  )
}

// ---- Author Card ----

type AuthorBlock = CobBlock<'cobAuthorRow' | 'cobAuthorCard'>

function AuthorCard({ block }: { block: AuthorBlock }): React.ReactElement {
  if (block.blockType === 'cobAuthorCard') {
    return (
      <Shell variant="cob-art-author cob-art-author--card">
        <div className="cob-art-author__box">
          <Media image={block.avatar} className="cob-art-author__avatar" />
          <p className="cob-art-author__name">{block.name}</p>
          {block.bio ? <p className="cob-art-author__bio">{block.bio}</p> : null}
        </div>
      </Shell>
    )
  }

  return (
    <Shell variant="cob-art-author cob-art-author--row" wrap="cob-art-author__row">
      <Media image={block.avatar} className="cob-art-author__avatar" />
      <div className="cob-art-author__info">
        {block.label ? <p className="cob-art-label">{block.label}</p> : null}
        <p className="cob-art-author__name">{block.name}</p>
        {block.bio ? <p className="cob-art-author__bio">{block.bio}</p> : null}
      </div>
    </Shell>
  )
}

// ---- Related Articles ----

type RelatedBlock = CobBlock<'cobRelGrid' | 'cobRelList'>

/** The title, linked when the editor gave a link. */
function RelatedTitle({ title, href }: { title: string; href?: string | null }): React.ReactElement {
  return <h3 className="cob-art-related__title">{href ? <a href={href}>{title}</a> : title}</h3>
}

function RelatedArticles({ block }: { block: RelatedBlock }): React.ReactElement {
  const heading = block.heading ? (
    <h2 className="cob-art-related__heading">{block.heading}</h2>
  ) : null

  if (block.blockType === 'cobRelList') {
    return (
      <Shell variant="cob-art-related cob-art-related--list">
        {heading}
        <ul className="cob-art-related__rows">
          {(block.items ?? []).map((item, index) => (
            <li className="cob-art-related__row" key={item.id ?? index}>
              <Media image={item.image} className="cob-art-related__thumb" />
              <div className="cob-art-related__info">
                <RelatedTitle title={item.title} href={item.href} />
                {item.description ? (
                  <p className="cob-art-related__excerpt">{item.description}</p>
                ) : null}
                {item.readTime ? <p className="cob-art-related__read">{item.readTime}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </Shell>
    )
  }

  return (
    <Shell variant="cob-art-related cob-art-related--grid">
      {heading}
      <ul className="cob-art-related__cards">
        {(block.items ?? []).map((item, index) => (
          <li className="cob-art-related__card" key={item.id ?? index}>
            <Media image={item.image} className="cob-art-related__image" />
            {item.category ? <p className="cob-art-label">{item.category}</p> : null}
            <RelatedTitle title={item.title} href={item.href} />
            {item.excerpt ? <p className="cob-art-related__excerpt">{item.excerpt}</p> : null}
            {item.readTime ? <p className="cob-art-related__read">{item.readTime}</p> : null}
          </li>
        ))}
      </ul>
    </Shell>
  )
}

/** Renders a COB Website article block, or `null` for any other block type. */
export function renderCobArticleBlock(block: PageBlock): React.ReactNode {
  switch (block.blockType) {
    case 'cobBodySingle':
    case 'cobBodyLead':
    case 'cobBodyHeading':
    case 'cobBodyTwoCol':
    case 'cobBodyThreeCol':
    case 'cobBodyCallout':
    case 'cobBodySidebar':
    case 'cobBodyImage':
    case 'cobBodyDropCap':
      return <BodyText block={block} />
    case 'cobHeroImage':
    case 'cobHeroSplit':
    case 'cobHeroText':
      return <Hero block={block} />
    case 'cobQuoteSimple':
    case 'cobQuotePull':
    case 'cobQuoteBox':
      return <Blockquote block={block} />
    case 'cobImageFull':
    case 'cobImageTwoUp':
    case 'cobImageText':
    case 'cobTextImage':
      return <ImageBlock block={block} />
    case 'cobHeaderLarge':
    case 'cobHeaderMedium':
    case 'cobHeaderSmall':
    case 'cobHeaderLabel':
      return <SectionHeader block={block} />
    case 'cobCtaBanner':
    case 'cobCtaInline':
    case 'cobCtaMinimal':
      return <CallToAction block={block} />
    case 'cobListBullets':
    case 'cobListNumbered':
    case 'cobListChecklist':
      return <List block={block} />
    case 'cobDividerDots':
    case 'cobDividerLine':
    case 'cobDividerAccent':
      return <Divider block={block} />
    case 'cobAuthorRow':
    case 'cobAuthorCard':
      return <AuthorCard block={block} />
    case 'cobRelGrid':
    case 'cobRelList':
      return <RelatedArticles block={block} />
    default:
      return null
  }
}
