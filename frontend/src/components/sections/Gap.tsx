import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { academy } from '../../content/academy'
import { ArrowRight } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

export function Gap() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const stage = sectionRef.current?.querySelector('.gap-stage')
      const college = sectionRef.current?.querySelector('.gap-card--college')
      const agency = sectionRef.current?.querySelector('.gap-card--need')
      const badge = sectionRef.current?.querySelector('.gap-bridge__badge')
      const logo = sectionRef.current?.querySelector('.gap-bridge__logo')
      const words = sectionRef.current?.querySelectorAll('.gap-born__word')
      if (!stage || !college || !agency || !badge || !logo || !words?.length) return

      const story = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'center center',
          end: '+=150%',
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      story
        .fromTo(college, { x: '-10vw', autoAlpha: 0.25 }, { x: 0, autoAlpha: 1, duration: 1, ease: 'none' }, 0)
        .fromTo(agency, { x: '10vw', autoAlpha: 0.25 }, { x: 0, autoAlpha: 1, duration: 1, ease: 'none' }, 0)
        .to(college, { filter: 'grayscale(1)', duration: 0.4 }, 0.35)
        .to(agency, { boxShadow: '0 0 48px rgba(41, 192, 238, .32)', duration: 0.4 }, 0.35)
        .to(badge, { autoAlpha: 0, scale: 0.8, duration: 0.28 }, 0.48)
        .fromTo(logo, { y: -100, autoAlpha: 0, scale: 0.82 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.38, ease: 'power2.out' }, 0.52)
        .fromTo(words, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.3, ease: 'power2.out' }, 0.72)

      return () => story.scrollTrigger?.kill()
    })
    return () => media.revert()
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
            <img className="gap-bridge__logo" src="/brand/logo-mark.webp" alt="" />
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

        <div className="gap-note" data-reveal>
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
