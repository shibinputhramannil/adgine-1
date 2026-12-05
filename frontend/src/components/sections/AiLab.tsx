import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Bot, Cpu, Sparkles } from 'lucide-react'
import { generateAd, type AdChannel, type CampaignAd } from '../../lib/api'
import { Copy } from '../ui/Icon'
import { MagneticButton } from '../ui/MagneticButton'
import { GeminiAiIcon, GoogleAdsIcon, InstagramIcon, MetaAdsIcon } from '../ui/BrandIcons'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const samples = ['a boutique bakery', 'a wellness studio', 'a Shopify skincare store']
const channels = [
  { id: 'meta', label: 'Meta Ad', Icon: MetaAdsIcon },
  { id: 'google', label: 'Google Search', Icon: GoogleAdsIcon },
  { id: 'reel', label: 'Instagram Reel', Icon: InstagramIcon },
] as const

function localFallback(business: string, channel: string): CampaignAd {
  const clean = business.trim().replace(/\.$/, '') || 'your business'
  const tag = clean
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 22)

  const headlineMap: Record<string, string> = {
    meta: `Stop scrolling: ${clean} built for real results.`,
    google: `${clean} — Book Today & Experience the Difference`,
    reel: `3 reasons why ${clean} is trending this week.`,
  }

  return {
    headline: headlineMap[channel] ?? `Make ${clean} impossible to ignore.`,
    caption: `A sharper offer, a clearer story and creative built to stop the scroll. That is what ${clean} deserves this season.`,
    hashtags: ['#AdgineAcademy', '#AIMarketing', `#${tag || 'Growth'}`],
    cta: channel === 'google' ? 'Get Instant Quote' : 'Book your spot',
    demo: true,
  }
}

function useTypewriter(text: string, enabled: boolean) {
  const [output, setOutput] = useState(text)
  const frame = useRef(0)

  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text)
      return
    }
    setOutput('')
    let index = 0
    const tick = () => {
      index += 1
      setOutput(text.slice(0, index))
      if (index < text.length) {
        frame.current = window.setTimeout(tick, 18)
      }
    }
    frame.current = window.setTimeout(tick, 120)
    return () => window.clearTimeout(frame.current)
  }, [text, enabled])

  return output
}

export function AiLab() {
  const [business, setBusiness] = useState('')
  const [channel, setChannel] = useState<AdChannel>('meta')
  const [result, setResult] = useState<CampaignAd | null>(null)
  const [loading, setLoading] = useState(false)
  const [source, setSource] = useState<'api' | 'fallback' | null>(null)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const typed = useTypewriter(result?.headline ?? '', Boolean(result))

  const onGenerate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = business.trim()
    if (value.length < 2) {
      setError('Tell us what your business sells (at least 2 characters).')
      return
    }
    setError('')
    setCopied(false)
    setLoading(true)
    try {
      const data = await generateAd(value, channel)
      setResult(data)
      setSource('api')
    } catch {
      setResult(localFallback(value, channel))
      setSource('fallback')
    } finally {
      setLoading(false)
    }
  }

  const copy = async () => {
    if (!result) return
    const text = `${result.headline}\n\n${result.caption}\n\n${result.hashtags.join(' ')}\n\nCTA: ${result.cta}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section section--ailab" id="ai-lab">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">
              <GeminiAiIcon size={15} /> AI Command Lab
            </p>
            <AnimatedHeading className="display">
              One prompt.
              <br />
              <span className="grad-text">A campaign start.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Experience the AI-assisted creative workflow inside the course. Pick a channel, enter what a business
              sells and generate conversion-ready copy in seconds.
            </p>
          </div>
        </div>

        <div className="ailab-grid">
          <form className="ai-form ai-form--glass" onSubmit={onGenerate} data-reveal="left">
            <div className="ai-channel-bar" role="group" aria-label="Target ad channel">
              {channels.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={`ai-channel-btn ${channel === id ? 'is-active' : ''}`}
                  aria-pressed={channel === id}
                  onClick={() => setChannel(id)}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <label htmlFor="ai-business">What does your business sell?</label>
            <input
              id="ai-business"
              className="field-input"
              value={business}
              onChange={(event) => setBusiness(event.target.value)}
              placeholder="e.g. Handmade cakes for celebrations"
              maxLength={120}
              autoComplete="off"
            />
            <div className="ai-samples" aria-label="Example businesses">
              {samples.map((sample) => (
                <button key={sample} type="button" className="chip-btn" onClick={() => setBusiness(sample)}>
                  {sample}
                </button>
              ))}
            </div>
            <div style={{ marginTop: '0.5rem' }}>
              <MagneticButton
                type="submit"
                variant="primary"
                icon={<Sparkles size={17} />}
                disabled={loading}
              >
                {loading ? 'Synthesizing…' : 'Generate AI copy'}
              </MagneticButton>
            </div>
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
          </form>

          <div className="ai-output ai-output--glass" data-reveal="right" aria-live="polite">
            <div className="ai-output__head">
              <span className="ai-output__status">
                <Cpu size={14} />
                {loading
                  ? 'CRAFTING YOUR DRAFT'
                  : source === 'api'
                  ? 'CAMPAIGN DRAFT READY'
                  : source === 'fallback'
                    ? 'LOCAL AI DEMO'
                    : 'AWAITING PROMPT'}
              </span>
              {result && (
                <button type="button" className="chip-btn" onClick={copy}>
                  <Copy size={13} /> {copied ? 'Copied' : 'Copy brief'}
                </button>
              )}
            </div>

            {loading ? (
              <p className="ai-output__waiting">Shaping a hook, caption and call to action for your campaign…</p>
            ) : result ? (
              <div className="ai-output__body">
                <h3 className="ai-output__headline">{typed}</h3>
                <p className="ai-output__caption">{result.caption}</p>
                <div className="ai-output__tags">
                  {result.hashtags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="ai-output__cta">
                  <span>Suggested next step</span>
                  <p>Close with: <strong>{result.cta}</strong></p>
                </div>
              </div>
            ) : (
              <div className="ai-output__empty">
                <Bot size={20} aria-hidden="true" />
                <p>Pick a channel and describe a business. Your campaign hook, caption, hashtags and call to action will appear here as a clean, ready-to-use draft.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
