import { academy } from '../../content/academy'
import { ArrowRight } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

export function Gap() {
  return (
    <section className="section section--light" id="overview">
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

        <div className="gap-grid">
          <article className="gap-card" data-reveal="left">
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
          </div>

          <article className="gap-card gap-card--need" data-reveal="right">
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
          <p>That’s when Adgine Academy was born.</p>
          <a className="text-link" href="#about">
            See how the programme works <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
