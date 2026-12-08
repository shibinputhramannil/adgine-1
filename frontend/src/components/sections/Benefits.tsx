import type { CSSProperties, PointerEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { academy } from '../../content/academy'
import { BarChart3, Briefcase, Cpu, Layers, Palette, Rocket, ShieldCheck, TrendingUp } from 'lucide-react'
import { GoogleAdsIcon, MetaAdsIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const icons = [Rocket, BarChart3, Briefcase, ShieldCheck, Layers, Palette, Cpu]

const pillarVisuals: Record<number, { image?: string; alt?: string; accent: string }> = {
  0: { image: '/media/pillars/pillar-1.jpg', alt: 'Modern digital marketing agency studio workspace', accent: '#35d7f5' },
  1: { accent: '#5fe0a0' },
  2: { image: '/media/pillars/pillar-3.jpg', alt: 'Marketing team collaborating on an agency project', accent: '#7c9cff' },
  3: { image: '/media/pillars/pillar-4.jpg', alt: 'Digital marketing portfolio displayed on studio monitor', accent: '#ff6eb6' },
  4: { image: '/media/pillars/pillar-5.jpg', alt: 'Layered glass architecture representing multi-disciplinary curriculum', accent: '#ffc45b' },
  5: { accent: '#35d7f5' },
  6: { image: '/media/hero-ai-laptop.webp', alt: 'AI marketing and generative creative workstation', accent: '#b28cff' },
}

export function Benefits() {
  const reduceMotion = useReducedMotion()

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    const rx = ((0.5 - py) * 9).toFixed(2)
    const ry = ((px - 0.5) * 9).toFixed(2)
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    card.style.setProperty('--rx', `${rx}deg`)
    card.style.setProperty('--ry', `${ry}deg`)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    const card = event.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  return (
    <section className="section section--dark-alt" id="why-adgine">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Why Adgine</p>
            <AnimatedHeading className="display">
              Learn it.
              <br />
              <span className="grad-text">Run it for real.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Build practical skills through guided learning, real projects and tools used across today’s digital industry.
            </p>
          </div>
        </div>

        <div className="bento bento--editorial">
          {academy.whyAdgine.map((item, index) => {
            const Icon = icons[index] ?? Cpu
            const visual = pillarVisuals[index] ?? { accent: '#35d7f5' }
            const isPerformance = index === 5
            const isLiveCampaign = index === 1

            return (
              <motion.div
                key={item.title}
                className={`bento-slot ${isPerformance ? 'bento-slot--performance' : ''}`}
                style={{ '--pillar-accent': visual.accent } as CSSProperties}
                initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.96 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.55, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
              >
                <article
                  className={`bento-pillar bento-pillar--3d ${isPerformance ? 'bento--performance' : ''}`}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                >
                  <div className="bento-media">
                    {visual.image ? (
                      <img src={visual.image} alt={visual.alt ?? item.title} loading="lazy" />
                    ) : isLiveCampaign ? (
                      <div className="bento-scene bento-scene--live" aria-hidden="true">
                        <div className="bento-scene__bar">
                          <span className="bento-scene__dot" />
                          <span>LIVE CAMPAIGN BRIEF</span>
                          <strong>ACTIVE</strong>
                        </div>
                        <svg className="bento-scene__spark" viewBox="0 0 320 74" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="liveArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#5fe0a0" stopOpacity="0.34" />
                              <stop offset="100%" stopColor="#5fe0a0" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d="M0,62 C40,56 65,44 105,46 C145,48 175,26 215,28 C255,30 285,12 320,8 L320,74 L0,74 Z" fill="url(#liveArea)" />
                          <path d="M0,62 C40,56 65,44 105,46 C145,48 175,26 215,28 C255,30 285,12 320,8" fill="none" stroke="#5fe0a0" strokeWidth="2.5" />
                        </svg>
                        <div className="bento-scene__metrics">
                          <div>
                            <small>Impressions</small>
                            <span>184.2K</span>
                          </div>
                          <div>
                            <small>CTR</small>
                            <span>3.42%</span>
                          </div>
                          <div>
                            <small>Leads</small>
                            <span>312</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bento-scene bento-scene--roas" aria-hidden="true">
                        <div className="bento-scene__roas-top">
                          <div className="bento__platforms">
                            <span className="bento__plat-tag">
                              <GoogleAdsIcon size={14} /> Google Ads
                            </span>
                            <span className="bento__plat-tag">
                              <MetaAdsIcon size={14} /> Meta Ads
                            </span>
                          </div>
                          <span className="bento-scene__roas-pill">
                            <TrendingUp size={13} /> 3.8x ROAS
                          </span>
                        </div>
                        <div className="bento__dashboard bento-scene__dash">
                          <div className="bento__bars">
                            <i style={{ height: '38%' }} />
                            <i style={{ height: '58%' }} />
                            <i style={{ height: '50%' }} />
                            <i style={{ height: '76%' }} />
                            <i style={{ height: '66%' }} />
                            <i style={{ height: '92%' }} />
                            <i style={{ height: '84%' }} />
                            <i style={{ height: '100%' }} />
                          </div>
                          <div className="bento__dash-label">
                            <span>CONVERSION LIFT +42%</span>
                            <span>LIVE</span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="bento-media__scrim" aria-hidden="true" />
                    <span className="bento-media__num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <span className="bento__icon-pill bento-media__icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                  </div>

                  <div className="bento-pillar__body">
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
