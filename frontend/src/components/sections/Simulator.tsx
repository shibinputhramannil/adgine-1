import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Cpu, Info, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { simulateCampaign, type AdPlatform, type CampaignGoal } from '../../lib/simulator'
import { ArrowUpRight } from '../ui/Icon'
import { GoogleAdsIcon, MetaAdsIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'
import './simulator.css'

const goals: CampaignGoal[] = ['Leads', 'Sales', 'Awareness']
const platforms: { key: AdPlatform; label: string }[] = [
  { key: 'Meta', label: 'Meta Ads' },
  { key: 'Google', label: 'Google Ads' },
  { key: 'Omni', label: 'AI Omni Mix' },
]

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const compact = new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 })

export function Simulator() {
  const [goal, setGoal] = useState<CampaignGoal>('Leads')
  const [platform, setPlatform] = useState<AdPlatform>('Meta')
  const [budget, setBudget] = useState(60000)
  const [audience, setAudience] = useState(600000)
  const [aiOptimized, setAiOptimized] = useState(true)

  const metrics = useMemo(
    () => simulateCampaign({ goal, platform, budget, audience, aiOptimized }),
    [goal, platform, budget, audience, aiOptimized],
  )
  const [displayMetrics, setDisplayMetrics] = useState(metrics)
  const displayMetricsRef = useRef(metrics)
  const metricTweenRef = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    metricTweenRef.current?.kill()
    const from = displayMetricsRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      displayMetricsRef.current = metrics
      setDisplayMetrics(metrics)
      return
    }

    const values = {
      reach: from.reach,
      clicks: from.clicks,
      ctr: from.ctr,
      cpc: from.cpc,
      leads: from.leads,
      confidenceLow: from.confidenceLow,
      confidenceHigh: from.confidenceHigh,
      roas: from.roas,
      frequency: from.frequency,
      efficiencyScore: from.efficiencyScore,
      saturationPct: from.saturationPct,
    }
    const curve = metrics.curvePoints.map((value, index) => ({ value: from.curvePoints[index] ?? value }))
    const timeline = gsap.timeline({
      onUpdate: () => {
        const next = {
          ...metrics,
          reach: Math.round(values.reach),
          clicks: Math.round(values.clicks),
          ctr: values.ctr,
          cpc: values.cpc,
          leads: Math.round(values.leads),
          confidenceLow: Math.round(values.confidenceLow),
          confidenceHigh: Math.round(values.confidenceHigh),
          roas: values.roas,
          frequency: values.frequency,
          efficiencyScore: Math.round(values.efficiencyScore),
          saturationPct: Math.round(values.saturationPct),
          curvePoints: curve.map((point) => point.value),
        }
        displayMetricsRef.current = next
        setDisplayMetrics(next)
      },
    })

    timeline.to(values, {
      reach: metrics.reach,
      clicks: metrics.clicks,
      ctr: metrics.ctr,
      cpc: metrics.cpc,
      leads: metrics.leads,
      confidenceLow: metrics.confidenceLow,
      confidenceHigh: metrics.confidenceHigh,
      roas: metrics.roas,
      frequency: metrics.frequency,
      efficiencyScore: metrics.efficiencyScore,
      saturationPct: metrics.saturationPct,
      duration: 0.5,
      ease: 'power2.out',
    }, 0)
    curve.forEach((point, index) => {
      timeline.to(point, { value: metrics.curvePoints[index], duration: 0.5, ease: 'power2.out' }, 0)
    })
    metricTweenRef.current = timeline
    return () => {
      timeline.kill()
    }
  }, [metrics])

  const funnel = useMemo(() => {
    const steps = [
      { key: 'imp', label: 'Impressions', value: metrics.impressions, shown: compact.format(metrics.impressions) },
      { key: 'reach', label: 'Reach', value: metrics.reach, shown: compact.format(displayMetrics.reach) },
      { key: 'clicks', label: 'Clicks', value: metrics.clicks, shown: compact.format(displayMetrics.clicks) },
      { key: 'lpv', label: 'Landing views', value: metrics.landingViews, shown: compact.format(metrics.landingViews) },
      { key: 'leads', label: goal === 'Sales' ? 'Conversions' : 'Leads', value: metrics.leads, shown: String(displayMetrics.leads) },
    ]
    const logs = steps.map((step) => Math.log10(Math.max(1, step.value)))
    const hi = Math.max(...logs)
    const lo = Math.min(...logs)
    return steps.map((step, index) => ({
      ...step,
      width: hi === lo ? 100 : 14 + ((logs[index] - lo) / (hi - lo)) * 86,
      rate: index === 0 ? null : Math.round((step.value / Math.max(1, steps[index - 1].value)) * 100),
    }))
  }, [metrics, displayMetrics.reach, displayMetrics.clicks, displayMetrics.leads, goal])

  const curve = displayMetrics.curvePoints
  const peakIndex = curve.reduce((best, value, index) => (value > curve[best] ? index : best), 0)
  const satZone = displayMetrics.saturationPct < 50 ? 'healthy' : displayMetrics.saturationPct < 75 ? 'watch' : 'high'
  const satLabel = satZone === 'healthy' ? 'Healthy' : satZone === 'watch' ? 'Watch' : 'Saturated'

  const budgetPct = ((budget - 10000) / (250000 - 10000)) * 100
  const audiencePct = ((audience - 50000) / (2000000 - 50000)) * 100

  return (
    <section className="section section--dark-alt" id="simulator">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">AI Campaign Simulator</p>
            <AnimatedHeading className="display">
              Model the mix.
              <br />
              <span className="grad-text">Predict the lift.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Test how budget, audience size, platform selection and AI bidding interact under diminishing-returns and
              frequency-fatigue curves.
            </p>
          </div>
        </div>

        <div className="sim-grid">
          <div className="sim-controls glass--dark" data-reveal="left">
            <div className="sim-group">
              <div className="sim-group__label">
                <span>Campaign objective</span>
              </div>
              <div className="segmented segmented--dark" role="group" aria-label="Campaign goal">
                {goals.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={goal === item}
                    onClick={() => setGoal(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="sim-group">
              <div className="sim-group__label">
                <span>Channel architecture</span>
              </div>
              <div className="segmented segmented--dark" role="group" aria-label="Advertising platform">
                {platforms.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={platform === item.key}
                    onClick={() => setPlatform(item.key)}
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}
                  >
                    {item.key === 'Meta' && <MetaAdsIcon size={14} />}
                    {item.key === 'Google' && <GoogleAdsIcon size={14} />}
                    {item.key === 'Omni' && <Sparkles size={14} />}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sim-group">
              <div className="sim-group__label">
                <label htmlFor="budget">Monthly ad spend</label>
                <span className="sim-group__value">{inr.format(budget)}</span>
              </div>
              <input
                id="budget"
                className="range"
                type="range"
                min={10000}
                max={250000}
                step={5000}
                value={budget}
                onChange={(event) => setBudget(Number(event.target.value))}
                style={{ '--pct': `${budgetPct}%` } as CSSProperties}
                aria-valuetext={`${inr.format(budget)} per month`}
              />
            </div>

            <div className="sim-group">
              <div className="sim-group__label">
                <label htmlFor="audience">Target audience pool</label>
                <span className="sim-group__value">{compact.format(audience)} people</span>
              </div>
              <input
                id="audience"
                className="range"
                type="range"
                min={50000}
                max={2000000}
                step={25000}
                value={audience}
                onChange={(event) => setAudience(Number(event.target.value))}
                style={{ '--pct': `${audiencePct}%` } as CSSProperties}
                aria-valuetext={`${compact.format(audience)} people`}
              />
            </div>

            <div className="sim-ai-toggle">
              <div>
                <span className="sim-ai-toggle__title">
                  <Cpu size={15} /> AI Advantage+ / PMax Bidding
                </span>
                <span className="sim-ai-toggle__sub">Dynamic creative &amp; conversion elasticity</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={aiOptimized}
                className={`ai-switch ${aiOptimized ? 'is-on' : ''}`}
                onClick={() => setAiOptimized((v) => !v)}
              >
                <span className="ai-switch__thumb" />
              </button>
            </div>
          </div>

          <div className="sx-panel" data-reveal="right" aria-live="polite">
            <header className="sx-head">
              <div>
                <p className="sx-title">Projected results</p>
                <p className="sx-sub">
                  {platforms.find((item) => item.key === platform)?.label} · {goal} · {aiOptimized ? 'AI optimised' : 'Manual bidding'}
                </p>
              </div>
              <div className="sx-eff">
                <span className="sx-eff__label">Efficiency score</span>
                <strong className="sx-eff__num">
                  {displayMetrics.efficiencyScore}
                  <small>/100</small>
                </strong>
                <span className="sx-eff__bar" aria-hidden="true">
                  <i style={{ width: `${displayMetrics.efficiencyScore}%` }} />
                </span>
              </div>
            </header>

            <dl className="sx-stats">
              <div className="sx-stat sx-stat--main">
                <dt>{goal === 'Sales' ? 'Conversions' : 'Leads'}</dt>
                <dd>{displayMetrics.leads}</dd>
                <span>
                  Range {displayMetrics.confidenceLow}–{displayMetrics.confidenceHigh}
                </span>
              </div>
              <div className="sx-stat">
                <dt>{displayMetrics.roas > 0 ? 'ROAS' : 'Frequency'}</dt>
                <dd>{displayMetrics.roas > 0 ? `${displayMetrics.roas.toFixed(2)}x` : `${displayMetrics.frequency.toFixed(2)}x`}</dd>
                <span>Return on ad spend</span>
              </div>
              <div className="sx-stat">
                <dt>CTR</dt>
                <dd>{displayMetrics.ctr.toFixed(2)}%</dd>
                <span>Click-through rate</span>
              </div>
              <div className="sx-stat">
                <dt>CPC</dt>
                <dd>{inr.format(displayMetrics.cpc)}</dd>
                <span>Cost per lead {inr.format(metrics.cpl)}</span>
              </div>
            </dl>

            <section className="sx-block" aria-label="Conversion funnel">
              <div className="sx-block__head">
                <h4>Conversion funnel</h4>
                <span>Share of previous step</span>
              </div>
              <ul className="sx-funnel">
                {funnel.map((step) => (
                  <li key={step.key} className="sx-funnel__row">
                    <span className="sx-funnel__label">{step.label}</span>
                    <span className="sx-funnel__track" aria-hidden="true">
                      <i style={{ width: `${step.width}%` }} />
                    </span>
                    <span className="sx-funnel__value">{step.shown}</span>
                    <span className="sx-funnel__rate">{step.rate === null ? '' : `${step.rate}%`}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="sx-split">
              <section className="sx-block" aria-label="14-day delivery score">
                <div className="sx-block__head">
                  <h4>14-day delivery score</h4>
                  <span>Peak: day {peakIndex + 1}</span>
                </div>
                <div className="sx-chart" aria-hidden="true">
                  <div className="sx-chart__y">
                    <span>100</span>
                    <span>50</span>
                    <span>0</span>
                  </div>
                  <div className="sx-chart__plot">
                    {curve.map((value, index) => (
                      <span
                        key={index}
                        className={`sx-chart__col ${index === peakIndex ? 'is-peak' : ''}`}
                        title={`Day ${index + 1}: ${Math.round(value * 100)}`}
                      >
                        <i style={{ height: `${Math.round(value * 100)}%` }} />
                      </span>
                    ))}
                  </div>
                  <div className="sx-chart__x">
                    {curve.map((_, index) => (
                      <span key={index}>{[0, 6, 13].includes(index) ? `D${index + 1}` : ''}</span>
                    ))}
                  </div>
                </div>
              </section>

              <section className="sx-block" aria-label="Audience saturation">
                <div className="sx-block__head">
                  <h4>Audience saturation</h4>
                  <span className={`sx-zone sx-zone--${satZone}`}>{satLabel}</span>
                </div>
                <div className="sx-sat__num">
                  {displayMetrics.saturationPct}
                  <small>%</small>
                </div>
                <div className={`sx-sat sx-sat--${satZone}`} aria-hidden="true">
                  <i style={{ width: `${displayMetrics.saturationPct}%` }} />
                </div>
                <div className="sx-sat__scale" aria-hidden="true">
                  <span>0</span>
                  <span>50</span>
                  <span>100</span>
                </div>
                <p className="sx-sat__note">Frequency {displayMetrics.frequency.toFixed(2)}x</p>
              </section>
            </div>

            <p className="sx-insight">
              <Info size={15} aria-hidden="true" />
              <span>{displayMetrics.aiInsight}</span>
            </p>

            <div className="sx-foot">
              <span>Demo — numbers are illustrative.</span>
              <a className="btn btn--primary btn--sm" href="#enquire">
                Master this in 3 months <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
