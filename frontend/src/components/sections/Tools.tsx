import type { CSSProperties } from 'react'
import type { SimpleIcon } from 'simple-icons'
import {
  siBuffer,
  siGoogle,
  siGoogleads,
  siGooglegemini,
  siGooglesearchconsole,
  siGrammarly,
  siMailchimp,
  siMeta,
  siSemrush,
  siShopify,
  siWoocommerce,
  siYoutubestudio,
  siZapier,
} from 'simple-icons'
import { academy } from '../../content/academy'
import { useTools } from '../../lib/api'
import { LinkedInIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const TOOL_GROUPS = [
  {
    title: 'Search & insights',
    note: 'Find demand, improve visibility and understand performance.',
    tools: ['Google Search Console', 'Semrush', 'Ubersuggest', 'Ahrefs', 'Google Trends', 'RankMath'],
  },
  {
    title: 'Campaigns & channels',
    note: 'Plan, launch and manage campaigns across the channels people use.',
    tools: ['Google Ads', 'Meta', 'LinkedIn', 'YouTube Studio', 'Buffer', 'Mailchimp'],
  },
  {
    title: 'Creative studio',
    note: 'Create the visual content and assets campaigns need.',
    tools: ['Photoshop', 'Canva', 'Illustrator', 'Adobe Express', 'Magnific'],
  },
  {
    title: 'AI & content',
    note: 'Support research, ideation, writing, video and presentations.',
    tools: ['Gemini', 'ChatGPT', 'Veo 3', 'Jasper', 'Gamma'],
  },
  {
    title: 'Commerce & automation',
    note: 'Connect workflows and build the foundations for online sales.',
    tools: ['Zapier', 'WooCommerce', 'Shopify'],
  },
] as const

const SIMPLE_BRANDS: Record<string, SimpleIcon> = {
  'Google Ads': siGoogleads,
  'Google Search Console': siGooglesearchconsole,
  'Google Trends': siGoogle,
  Meta: siMeta,
  Gemini: siGooglegemini,
  Semrush: siSemrush,
  'YouTube Studio': siYoutubestudio,
  Buffer: siBuffer,
  Mailchimp: siMailchimp,
  Shopify: siShopify,
  WooCommerce: siWoocommerce,
  Zapier: siZapier,
  Grammarly: siGrammarly,
}

const BRAND_INITIALS: Record<string, { mark: string; color: string }> = {
  Ubersuggest: { mark: 'U', color: '#ff8a3d' },
  Ahrefs: { mark: 'a', color: '#ff6b54' },
  RankMath: { mark: 'RM', color: '#ff9f2e' },
  Photoshop: { mark: 'Ps', color: '#31a8ff' },
  Canva: { mark: 'C', color: '#00c4cc' },
  Illustrator: { mark: 'Ai', color: '#ff9a00' },
  'Adobe Express': { mark: 'Ae', color: '#ff4b55' },
  Magnific: { mark: 'M', color: '#c875ff' },
  ChatGPT: { mark: 'AI', color: '#d7f5ea' },
  'Veo 3': { mark: 'V', color: '#a4a0ff' },
  Jasper: { mark: 'J', color: '#ffbd69' },
  Gamma: { mark: 'G', color: '#b6a0ff' },
}

function BrandMark({ name }: { name: string }) {
  const icon = SIMPLE_BRANDS[name]
  if (icon) {
    return (
      <svg className="tool-brand__svg" viewBox="0 0 24 24" role="img" aria-label={`${name} logo`}>
        <path d={icon.path} fill={`#${icon.hex}`} />
      </svg>
    )
  }

  if (name === 'LinkedIn') {
    return <LinkedInIcon className="tool-brand__svg tool-brand__linkedin" size={24} aria-label="LinkedIn logo" />
  }

  const { mark, color } = BRAND_INITIALS[name] ?? { mark: name.slice(0, 2), color: '#9bdfff' }
  return (
    <span className="tool-brand__monogram" style={{ '--brand-color': color } as CSSProperties} aria-hidden="true">
      {mark}
    </span>
  )
}

function ToolTile({ name, index }: { name: string; index: number }) {
  return (
    <div className="tool-brand" style={{ '--tool-index': index } as CSSProperties}>
      <span className="tool-brand__mark"><BrandMark name={name} /></span>
      <span className="tool-brand__name">{name}</span>
      <span className="tool-brand__status" aria-hidden="true" />
    </div>
  )
}

export function Tools() {
  const { data: apiTools } = useTools()
  const tools = apiTools && apiTools.length > 0 ? apiTools : academy.tools
  const grouped = TOOL_GROUPS.map((group) => ({ ...group, tools: group.tools.filter((tool) => tools.includes(tool)) }))
    .filter((group) => group.tools.length > 0)
  const knownTools = new Set(TOOL_GROUPS.flatMap((group) => group.tools))
  const extraTools = tools.filter((tool) => !knownTools.has(tool as (typeof TOOL_GROUPS)[number]['tools'][number]))

  return (
    <section className="section section--dark-alt tools-section">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
          <p className="eyebrow">Tools you'll master</p>
            <AnimatedHeading className="display">
              A real stack.
              <br />
              <span className="grad-text">Not a slideshow.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Practice with the platforms used across search, campaigns, creative, AI and commerce.
            </p>
          </div>
        </div>

        <div className="tool-ecosystem" data-reveal>
          {grouped.map((group, groupIndex) => (
            <article className="tool-cluster" key={group.title}>
              <header className="tool-cluster__head">
                <span className="tool-cluster__index">0{groupIndex + 1}</span>
                <div className="tool-cluster__copy">
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                </div>
                <span className="tool-cluster__count">{String(group.tools.length).padStart(2, '0')} tools</span>
              </header>
              <div className="tool-brand-grid">
                {group.tools.map((tool, index) => <ToolTile key={tool} name={tool} index={index} />)}
              </div>
            </article>
          ))}
          {extraTools.length > 0 && (
            <article className="tool-cluster tool-cluster--extras">
              <header className="tool-cluster__head">
                <span className="tool-cluster__index">+</span>
                <div className="tool-cluster__copy"><h3>More in the toolkit</h3></div>
                <span className="tool-cluster__count">
                  {String(extraTools.length).padStart(2, '0')} {extraTools.length === 1 ? 'tool' : 'tools'}
                </span>
              </header>
              <div className="tool-brand-grid">
                {extraTools.map((tool, index) => <ToolTile key={tool} name={tool} index={index} />)}
              </div>
            </article>
          )}
        </div>

        <p className="tools-note">Build practical skills across the tools used by today’s marketing teams.</p>
      </div>
    </section>
  )
}
