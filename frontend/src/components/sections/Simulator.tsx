import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Bot, Cpu, Sparkles, TrendingUp } from 'lucide-react'
import gsap from 'gsap'
import { simulateCampaign, type AdPlatform, type CampaignGoal } from '../../lib/simulator'
import { ArrowUpRight } from '../ui/Icon'
import { GoogleAdsIcon, MetaAdsIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'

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
  const gradientId = `spark-${useId().replace(/:/g, '')}`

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

  const sparkPath = useMemo(() => {
    const width = 360
    const height = 84
    const points = displayMetrics.curvePoints.map((val, index) => [
      index * (width / (displayMetrics.curvePoints.length - 1)),
      height - val * height,
    ] as const)
    const line = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
    return { line, area: `${line} L${width},${height} L0,${height} Z` }
  }, [displayMetrics.curvePoints])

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

          <div className="sim-panel sim-panel--futuristic" data-reveal="right" aria-live="polite">
            <div className="sim-panel__top">
              <span className="sim-panel__label">
                {platform.toUpperCase()} · {goal.toUpperCase()} · {aiOptimized ? 'AI OPTIMIZED' : 'MANUAL'}
              </span>
              <span className="efficiency-pill">
                <TrendingUp size={13} /> Efficiency {displayMetrics.efficiencyScore}/100
              </span>
            </div>

            <div className="metric-grid">
              <div className="metric">
                <span className="metric__value">{compact.format(displayMetrics.reach)}</span>
                <span className="metric__label">Est. Reach</span>
              </div>
              <div className="metric">
                <span className="metric__value">{compact.format(displayMetrics.clicks)}</span>
                <span className="metric__label">Clicks</span>
              </div>
              <div className="metric">
                <span className="metric__value">{displayMetrics.ctr.toFixed(2)}%</span>
                <span className="metric__label">CTR</span>
              </div>
              <div className="metric">
                <span className="metric__value">{inr.format(displayMetrics.cpc)}</span>
                <span className="metric__label">Est. CPC</span>
              </div>
              <div className="metric">
                <span className="metric__value">{displayMetrics.leads}</span>
                <span className="metric__label">
                  {goal === 'Sales' ? 'Conversions' : 'Leads'} ({displayMetrics.confidenceLow}–{displayMetrics.confidenceHigh})
                </span>
              </div>
              <div className="metric">
                <span className="metric__value">{displayMetrics.roas > 0 ? `${displayMetrics.roas.toFixed(2)}x` : `${displayMetrics.frequency.toFixed(2)}x`}</span>
                <span className="metric__label">{displayMetrics.roas > 0 ? 'Est. ROAS' : 'Frequency'}</span>
              </div>
            </div>
            <p className="sim-panel__label">Demo — numbers are illustrative.</p>

            <div className="sim-chart">
              <div className="sim-chart__head">
                <span>14-day AI learning &amp; delivery curve</span>
                <span>Saturation {displayMetrics.saturationPct}% · Freq {displayMetrics.frequency.toFixed(2)}x</span>
              </div>
              <svg viewBox="0 0 360 84" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#29c0ee" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={sparkPath.area} fill={`url(#${gradientId})`} />
                <path d={sparkPath.line} fill="none" stroke="#29c0ee" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="sim-insight">
              <Bot size={16} aria-hidden="true" />
              <p>{displayMetrics.aiInsight}</p>
            </div>

            <div className="sim-panel__foot">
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
