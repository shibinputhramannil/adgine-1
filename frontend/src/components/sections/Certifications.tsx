import { academy } from '../../content/academy'
import { AnimatedHeading } from '../ui/AnimatedHeading'
import { BadgeCheck } from 'lucide-react'

export function Certifications() {
  return (
    <section className="section section--paper-deep">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Certifications</p>
            <AnimatedHeading className="display display--light">
              Proof that
              <br />
              <span className="grad-text">travels with you.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Explore certification pathways from academy completion to credentials from international platforms.
            </p>
          </div>
        </div>

        <div className="cert-fan">
          {academy.certifications.map((cert, index) => (
            <article
              className="cert-card"
              data-cursor="View"
              key={cert.title}
              tabIndex={0}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect()
                const x = ((event.clientX - bounds.left) / bounds.width) * 100
                const y = ((event.clientY - bounds.top) / bounds.height) * 100
                event.currentTarget.style.setProperty('--mx', `${x}%`)
                event.currentTarget.style.setProperty('--my', `${y}%`)
              }}
            >
              <div className="cert-card__mark" aria-hidden="true">
                <span className="cert-card__ribbon cert-card__ribbon--left" />
                <span className="cert-card__ribbon cert-card__ribbon--right" />
                <BadgeCheck
                  className="cert-card__badge-icon"
                  strokeWidth={1.8}
                  style={{ fill: `url(#cert-gold-${index})` }}
                >
                  <defs>
                    <linearGradient id={`cert-gold-${index}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fff0b3" />
                      <stop offset="48%" stopColor="#e6b64e" />
                      <stop offset="100%" stopColor="#a96816" />
                    </linearGradient>
                  </defs>
                </BadgeCheck>
              </div>
              <div className="cert-card__body">
                <h3>{cert.title}</h3>
                <p>{cert.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="tools-note" style={{ marginTop: '1.6rem' }}>
          Mark your progress and carry your achievements into your next opportunity.
        </p>
      </div>
    </section>
  )
}
