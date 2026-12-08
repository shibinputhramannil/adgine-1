import { motion } from 'framer-motion'
import { BarChart3, Bot, Layers, Link2, Mail, Palette, PenTool, Search, ShoppingBag, ShoppingCart, Tag, Users, Zap } from 'lucide-react'
import { Counter } from '../ui/MotionBits'
import { MagneticButton } from '../ui/MagneticButton'
import { Compass } from '../ui/Icon'
import {
  AnalyticsIcon,
  GeminiAiIcon,
  GoogleAdsIcon,
  GoogleGIcon,
  InstagramIcon,
  LinkedInIcon,
  MetaAdsIcon,
  XSocialIcon,
  YouTubeIcon,
} from '../ui/BrandIcons'
import './hero-stack.css'

const marqueePlatforms = [
  { label: 'GA4 Analytics', Icon: AnalyticsIcon },
  { label: 'Canva', Icon: Palette },
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'ChatGPT', Icon: Bot },
  { label: 'YouTube Studio', Icon: YouTubeIcon },
  { label: 'Semrush', Icon: Search },
  { label: 'Google Search', Icon: GoogleGIcon },
  { label: 'Photoshop', Icon: Layers },
  { label: 'LinkedIn', Icon: LinkedInIcon },
  { label: 'Mailchimp', Icon: Mail },
  { label: 'X / Social', Icon: XSocialIcon },
  { label: 'Illustrator', Icon: PenTool },
  { label: 'Google Ads', Icon: GoogleAdsIcon },
  { label: 'Shopify', Icon: ShoppingBag },
  { label: 'Meta Ads', Icon: MetaAdsIcon },
  { label: 'Zapier', Icon: Zap },
  { label: 'Gemini AI', Icon: GeminiAiIcon },
  { label: 'Ahrefs', Icon: Link2 },
  { label: 'Looker Studio', Icon: BarChart3 },
  { label: 'HubSpot', Icon: Users },
  { label: 'Tag Manager', Icon: Tag },
  { label: 'WooCommerce', Icon: ShoppingCart },
]

// Signature colour of each tool, so the chips read like the real apps.
const toolColors: Record<string, string> = {
  Canva: '#00c4cc',
  ChatGPT: '#19c39b',
  Semrush: '#ff642d',
  Photoshop: '#31a8ff',
  Mailchimp: '#ffe01b',
  Illustrator: '#ff9a00',
  Shopify: '#95bf47',
  Zapier: '#ff4f00',
  Ahrefs: '#4f8bff',
  'Looker Studio': '#4285f4',
  HubSpot: '#ff7a59',
  'Tag Manager': '#5aa0f5',
  WooCommerce: '#b886d6',
}

export function Hero() {
  return (
    <section
      className="hero"
      id="top"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        const x = ((event.clientX - bounds.left) / bounds.width) * 100
        const y = ((event.clientY - bounds.top) / bounds.height) * 100
        event.currentTarget.style.setProperty('--hero-mx', `${x}%`)
        event.currentTarget.style.setProperty('--hero-my', `${y}%`)
      }}
    >
      <div className="hero__background-image" aria-hidden="true" />
      <div className="hero__background-shade" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="container">
        <div className="hero__grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow hero__eyebrow">Adgine Creators Academy · Kerala</p>
            <h1 className="hero__title hero__title--opening">
              <span className="hero__title-first">Impact,</span>
              <span className="hero__title-gradient">not impressions.</span>
            </h1>
            <p className="hero__sub">
              <strong>AI Integrated Digital Marketing &amp; Graphic Design</strong> — a three-month, agency-built
              programme where you plan real campaigns, run live projects and leave with work that proves it.
            </p>

            <div className="hero__actions">
              <MagneticButton href="#curriculum" variant="primary">
                Explore the course
              </MagneticButton>
              <MagneticButton href="#enquire" variant="ghost" icon={<Compass size={17} />}>
                Book a counselling call
              </MagneticButton>
            </div>
          </motion.div>

        </div>

        <div className="stack-marquee" aria-label="Core stack platforms">
          <div className="stack-marquee__viewport">
            <div className="stack-marquee__track" style={{ animationDuration: `${marqueePlatforms.length * 3.1}s` }}>
              {[...marqueePlatforms, ...marqueePlatforms].map(({ label, Icon }, index) => (
                <span className="stack-marquee__pill" key={`${label}-${index}`}>
                  <Icon size={16} style={toolColors[label] ? { color: toolColors[label] } : undefined} />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pdf-stats" aria-label="Programme highlights">
          <div className="pdf-stat">
            <div className="pdf-stat__box">
              <span className="pdf-stat__num">
                <Counter value={3} pad={2} />
              </span>
              <span className="pdf-stat__unit">MONTHS</span>
            </div>
            <h2 className="pdf-stat__label">Practical Learning</h2>
          </div>

          <div className="pdf-stat">
            <div className="pdf-stat__box">
              <span className="pdf-stat__num">
                <Counter value={300} suffix="+" />
              </span>
            </div>
            <h2 className="pdf-stat__label">Learning Hours</h2>
          </div>

          <div className="pdf-stat">
            <div className="pdf-stat__box">
              <span className="pdf-stat__num">
                <Counter value={14} />
              </span>
            </div>
            <h2 className="pdf-stat__label">Curriculum modules</h2>
          </div>
        </div>
      </div>
    </section>
  )
}
