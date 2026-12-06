import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { academy } from '../../content/academy'
import { ArrowRight } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'
import './gap-fix.css'

export function Gap() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const stage = sectionRef.current?.querySelector<HTMLElement>('.gap-stage')
    const college = sectionRef.current?.querySelector<HTMLElement>('.gap-card--college')
    const agency = sectionRef.current?.querySelector<HTMLElement>('.gap-card--need')
    const badge = sectionRef.current?.querySelector<HTMLElement>('.gap-bridge__badge')
    const logo = sectionRef.current?.querySelector<HTMLElement>('.gap-bridge__logo')
    const words = sectionRef.current?.querySelectorAll<HTMLElement>('.gap-born__word')
    if (!stage || !college || !agency || !badge || !logo || !words?.length) return

    const refresh = () => ScrollTrigger.refresh()
    const fonts = document.fonts?.ready
    if (fonts) fonts.then(refresh).catch(() => {})
    if (document.readyState === 'complete') refresh()
    else window.addEventListener('load', refresh, { once: true })

    const media = gsap.matchMedia()
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(words, { autoAlpha: 0, y: 24 })
      const story = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 15%',
          end: '+=95%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      story
        .fromTo(college, { x: '-6vw', autoAlpha: 0.5, scale: 0.96 }, { x: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: 'none' }, 0)
        .fromTo(agency, { x: '6vw', autoAlpha: 0.5, scale: 0.96 }, { x: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: 'none' }, 0)
        .to(college, { filter: 'grayscale(0.8)', duration: 0.2, ease: 'none' }, 0.28)
        .to(agency, { boxShadow: '0 0 48px rgba(41, 192, 238, 0.32)', duration: 0.2, ease: 'none' }, 0.28)
        .to(badge, { autoAlpha: 0, duration: 0.18, ease: 'none' }, 0.42)
        .fromTo(logo, { y: -60, autoAlpha: 0, scale: 0.8 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.24, ease: 'power2.out' }, 0.5)
        .to(words, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.2, ease: 'power2.out' }, 0.68)

      return () => {
        story.scrollTrigger?.kill()
        story.kill()
        gsap.set([college, agency, badge, logo, ...Array.from(words)], { clearProps: 'all' })
      }
    })

    media.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      gsap.set([college, agency, ...Array.from(words)], { clearProps: 'all' })
      const reveal = gsap.from([college, agency, ...Array.from(words)], {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        once: true,
        scrollTrigger: {
          trigger: stage,
          start: 'top 85%',
          once: true,
        },
      })
      return () => {
        reveal.scrollTrigger?.kill()
        reveal.kill()
      }
    })

    return () => {
      window.removeEventListener('load', refresh)
      media.revert()
    }
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="section section--light gap-story" id="overview">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">The gap we close</p>
            <AnimatedHeading className="display display--light">
              Our journey
              <br />
              <span className="grad-text">began with a gap.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Students were learning digital marketing without experiencing the industry. The industry needed practical
              skills while training stayed theoretical. Adgine was built to close that distance — inside a working
              agency.
            </p>
          </div>
        </div>

        <div className="gap-stage">
          <div className="gap-grid">
            <article className="gap-card gap-card--college">
              <span className="gap-card__tag">What college teaches</span>
              <h3>Theory, memorised.</h3>
              <ul>
                {academy.gap.college.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <div className="gap-bridge" aria-hidden="true">
              <div className="gap-bridge__badge">THE GAP</div>
              <img className="gap-bridge__logo" src="/brand/logo-mark.webp" alt="" width="118" height="153" loading="lazy" />
            </div>

            <article className="gap-card gap-card--need">
              <span className="gap-card__tag">What agencies need</span>
              <h3>Impact, measured.</h3>
              <ul>
                {academy.gap.agency.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="gap-note">
            <p className="gap-born" aria-label="That’s when Adgine Academy was born.">
              <span className="gap-born__word" aria-hidden="true">That’s</span>{' '}
              <span className="gap-born__word" aria-hidden="true">when</span>{' '}
              <span className="gap-born__word" aria-hidden="true">Adgine</span>{' '}
              <span className="gap-born__word" aria-hidden="true">Academy</span>{' '}
              <span className="gap-born__word" aria-hidden="true">was</span>{' '}
              <span className="gap-born__word" aria-hidden="true">born.</span>
            </p>
            <a className="text-link" href="#about">
              See how the programme works <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
