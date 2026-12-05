import type { CSSProperties } from 'react'
import { academy } from '../../content/academy'
import { ArrowUpRight, Compass, Graduation, Layers, Rocket } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

const icons = [Compass, Graduation, Layers, Rocket]

export function Journey() {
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

        <div className="journey-stack">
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
