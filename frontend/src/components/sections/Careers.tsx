import type { CSSProperties } from 'react'
import { academy } from '../../content/academy'
import { useCareers } from '../../lib/api'
import { ArrowUpRight } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

export function Careers() {
  const { data: apiCareers } = useCareers()
  const careers = apiCareers && apiCareers.length > 0 ? apiCareers : academy.careers

  return (
    <section className="section section--dark-alt">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Career directions</p>
            <AnimatedHeading className="display">
              Find your
              <br />
              <span className="grad-text">orbit.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Explore career paths across performance marketing, search, content and social media.
            </p>
          </div>
        </div>

        <div className="career-grid">
          {careers.map((career, index) => (
            <article className="career-card" key={career.title} data-reveal style={{ '--reveal-delay': `${index * 55}ms` } as CSSProperties}>
              <span className="career-card__num">0{index + 1}</span>
              <h3>{career.title}</h3>
              <p>{career.description}</p>
              <span className="career-card__arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </article>
          ))}
        </div>

        <p className="tools-note" style={{ marginTop: '1.6rem' }}>
          Build practical experience and a portfolio to support your next career step.
        </p>
      </div>
    </section>
  )
}
