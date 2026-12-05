import { motion } from 'framer-motion'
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

const marqueePlatforms = [
  { label: 'GA4 Analytics', Icon: AnalyticsIcon },
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'YouTube Studio', Icon: YouTubeIcon },
  { label: 'Google Search', Icon: GoogleGIcon },
  { label: 'LinkedIn', Icon: LinkedInIcon },
  { label: 'X / Social', Icon: XSocialIcon },
  { label: 'Google Ads', Icon: GoogleAdsIcon },
  { label: 'Meta Ads', Icon: MetaAdsIcon },
  { label: 'Gemini AI', Icon: GeminiAiIcon },
]

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__background-image" aria-hidden="true" />
      <div className="hero__background-shade" aria-hidden="true" />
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
          <div className="stack-marquee__label">CORE STACK</div>
          <div className="stack-marquee__viewport">
            <div className="stack-marquee__track">
              {[...marqueePlatforms, ...marqueePlatforms].map(({ label, Icon }, index) => (
                <span className="stack-marquee__pill" key={`${label}-${index}`}>
                  <Icon size={16} />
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
                <Counter value={20} suffix="+" />
              </span>
            </div>
            <h2 className="pdf-stat__label">Advanced modules</h2>
          </div>
        </div>
      </div>
    </section>
  )
}
