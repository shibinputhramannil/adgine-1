import { academy } from '../../content/academy'
import { GlowCard } from '../ui/MotionBits'
import { BarChart3, Briefcase, Cpu, Layers, Palette, Rocket, ShieldCheck } from 'lucide-react'
import { GoogleAdsIcon, MetaAdsIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const icons = [Rocket, BarChart3, Briefcase, ShieldCheck, Layers, Palette, Cpu]

export function Benefits() {
  return (
    <section className="section section--dark-alt">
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

        <div className="bento">
          {academy.whyAdgine.map((item, index) => {
            const Icon = icons[index] ?? Cpu
            const isPerformance = index === 5
            return (
              <GlowCard key={item.title} className={isPerformance ? 'bento--performance' : ''}>
                <div className="bento__head">
                  <span className="bento__num">0{index + 1}</span>
                  <span className="bento__icon-pill" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>

                {isPerformance && (
                  <div className="bento__perf-footer" aria-hidden="true">
                    <div className="bento__platforms">
                      <span className="bento__plat-tag">
                        <GoogleAdsIcon size={14} /> Google Ads
                      </span>
                      <span className="bento__plat-tag">
                        <MetaAdsIcon size={14} /> Meta Ads
                      </span>
                    </div>
                    <div className="bento__dashboard">
                      <div className="bento__bars">
                        <i style={{ height: '42%' }} />
                        <i style={{ height: '68%' }} />
                        <i style={{ height: '54%' }} />
                        <i style={{ height: '86%' }} />
                        <i style={{ height: '72%' }} />
                        <i style={{ height: '100%' }} />
                      </div>
                      <div className="bento__dash-label">
                        <span>ROAS</span>
                        <span>LIVE</span>
                      </div>
                    </div>
                  </div>
                )}
              </GlowCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
