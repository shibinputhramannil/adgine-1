import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Activity, Bot, Cpu, Sparkles } from 'lucide-react'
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
  const ringLength = 2 * Math.PI * 26
  const satCells = 20
  const satLit = Math.round((displayMetrics.saturationPct / 100) * satCells)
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
            <div className="sx-top">
              <div className="sx-top__id">
                <span className="sx-live">
                  <i aria-hidden="true" /> Live model
                </span>
                <span className="sx-tag">
                  {platform.toUpperCase()} · {goal.toUpperCase()} · {aiOptimized ? 'AI OPTIMIZED' : 'MANUAL'}
                </span>
              </div>
              <div className="sx-ring" aria-label={`Efficiency score ${displayMetrics.efficiencyScore} out of 100`}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle className="sx-ring__track" cx="32" cy="32" r="26" />
                  <circle
                    className="sx-ring__fill"
                    cx="32"
                    cy="32"
                    r="26"
                    strokeDasharray={ringLength}
                    strokeDashoffset={ringLength * (1 - displayMetrics.efficiencyScore / 100)}
                  />
                </svg>
                <span className="sx-ring__num">{displayMetrics.efficiencyScore}</span>
                <span className="sx-ring__cap">/100</span>
              </div>
            </div>

            <div className="sx-kpis">
              <div className="sx-kpi">
                <span className="sx-kpi__label">{goal === 'Sales' ? 'Conversions' : 'Leads'}</span>
                <span className="sx-kpi__value sx-kpi__value--hero">{displayMetrics.leads}</span>
                <span className="sx-kpi__sub">
                  Range {displayMetrics.confidenceLow}–{displayMetrics.confidenceHigh}
                </span>
              </div>
              <div className="sx-kpi">
                <span className="sx-kpi__label">{displayMetrics.roas > 0 ? 'Est. ROAS' : 'Frequency'}</span>
                <span className="sx-kpi__value sx-kpi__value--hero">
                  {displayMetrics.roas > 0 ? `${displayMetrics.roas.toFixed(2)}x` : `${displayMetrics.frequency.toFixed(2)}x`}
                </span>
                <span className="sx-kpi__sub">Freq {displayMetrics.frequency.toFixed(2)}x</span>
              </div>
              <div className="sx-kpi">
                <span className="sx-kpi__label">CTR</span>
                <span className="sx-kpi__value">{displayMetrics.ctr.toFixed(2)}%</span>
                <span className="sx-kpi__sub">Click-through</span>
              </div>
              <div className="sx-kpi">
                <span className="sx-kpi__label">Est. CPC</span>
                <span className="sx-kpi__value">{inr.format(displayMetrics.cpc)}</span>
                <span className="sx-kpi__sub">CPL {inr.format(metrics.cpl)}</span>
              </div>
            </div>

            <div className="sx-card">
              <div className="sx-card__head">
                <span>
                  <Activity size={13} aria-hidden="true" /> Conversion funnel
                </span>
                <span>Log scale</span>
              </div>
              <ul className="sx-funnel">
                {funnel.map((step, index) => (
                  <li key={step.key} className="sx-funnel__row">
                    <span className="sx-funnel__label">{step.label}</span>
                    <span className="sx-funnel__track">
                      <span
                        className="sx-funnel__bar"
                        style={{ width: `${step.width}%`, '--n': index } as CSSProperties}
                      />
                    </span>
                    <span className="sx-funnel__value">
                      {step.shown}
                      {step.rate !== null && <small>{step.rate}%</small>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sx-split">
              <div className="sx-card">
                <div className="sx-card__head">
                  <span>14-day delivery score</span>
                  <span>Peak D{peakIndex + 1}</span>
                </div>
                <div className="sx-bars" aria-hidden="true">
                  {curve.map((value, index) => (
                    <span key={index} className={`sx-bars__col ${index === peakIndex ? 'is-peak' : ''}`}>
                      <i style={{ height: `${Math.round(value * 100)}%` }} />
                    </span>
                  ))}
                </div>
                <div className="sx-bars__axis" aria-hidden="true">
                  <span>D1</span>
                  <span>D5</span>
                  <span>D10</span>
                  <span>D14</span>
                </div>
              </div>

              <div className="sx-card">
                <div className="sx-card__head">
                  <span>Audience saturation</span>
                  <span className={`sx-zone sx-zone--${satZone}`}>{satLabel}</span>
                </div>
                <div className="sx-sat__num">
                  {displayMetrics.saturationPct}
                  <small>%</small>
                </div>
                <div className={`sx-sat sx-sat--${satZone}`} aria-hidden="true">
                  {Array.from({ length: satCells }, (_, index) => (
                    <i key={index} className={index < satLit ? 'is-lit' : ''} />
                  ))}
                </div>
                <p className="sx-sat__note">Frequency {displayMetrics.frequency.toFixed(2)}x</p>
              </div>
            </div>

            <div className="sx-insight">
              <Bot size={16} aria-hidden="true" />
              <p>{displayMetrics.aiInsight}</p>
            </div>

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
