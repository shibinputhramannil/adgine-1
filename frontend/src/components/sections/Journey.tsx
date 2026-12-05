import type { CSSProperties } from 'react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { academy } from '../../content/academy'
import { ArrowUpRight, Compass, Graduation, Layers, Rocket } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const icons = [Compass, Graduation, Layers, Rocket]
gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Journey() {
  const stackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.journey-card', stackRef.current)
      cards.slice(0, -1).forEach((card, index) => {
        const next = cards[index + 1]
        gsap.to(card, {
          scale: 0.92,
          opacity: 0.6,
          transformOrigin: 'center top',
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top 85%',
            end: () => `top ${100 + index * 24}px`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      })
    })
    return () => media.revert()
  }, { scope: stackRef })

  return (
    <section className="section section--light">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">How it works</p>
            <AnimatedHeading className="display display--light">
              Four moves.
              <br />
              <span className="grad-text">One launch.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>Enrol, learn, build and launch. The programme moves in one direction: toward work you can show.</p>
          </div>
        </div>

        <div ref={stackRef} className="journey-stack">
          {academy.journey.map((step, index) => {
            const Icon = icons[index] ?? Rocket
            return (
              <article
                key={step.step}
                className="journey-card"
                data-reveal
                style={{ '--i': index, '--reveal-delay': `${index * 70}ms` } as CSSProperties}
              >
                <span className="journey-card__num" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                    {step.step}
                  </p>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
                <span className="journey-card__icon" aria-hidden="true">
                  <Icon size={19} />
                </span>
              </article>
            )
          })}
        </div>

        <p style={{ margin: '1.5rem 0 0' }} data-reveal>
          <a className="text-link" href="#curriculum">
            Open the curriculum map <ArrowUpRight size={15} />
          </a>
        </p>
      </div>
    </section>
  )
}
