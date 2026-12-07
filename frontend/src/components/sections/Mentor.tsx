import { Globe2, Sparkles } from 'lucide-react'
import { academy } from '../../content/academy'
import { AnimatedHeading } from '../ui/AnimatedHeading'
import './mentor-fix.css'

export function Mentor() {
  return (
    <section className="section section--dark" id="mentor">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Your mentor</p>
            <AnimatedHeading className="display">
              Learn from
              <br />
              <span className="grad-text">a practitioner.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>Digital marketing strategy, performance media, automation and AI — taught by someone who uses them.</p>
          </div>
        </div>

        <div className="mentor-grid">
          <figure className="portrait-wrap" data-reveal="left">
            <div className="portrait-stage">
              <div className="portrait-glow" aria-hidden="true" />
              <span className="portrait-orbit portrait-orbit--one" aria-hidden="true" />
              <span className="portrait-orbit portrait-orbit--two" aria-hidden="true" />
              <img
                src="/media/mentor-jothika-cutout.webp"
                alt="Jothika VR, Digital Marketing Trainer at Adgine Creators Academy"
                width={625}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="portrait-caption">
              <div className="portrait-caption__name">
                <span>Jothika VR</span>
                <span className="portrait-caption__role">Digital Marketing Trainer</span>
              </div>
              <span className="portrait-caption__badge"><Globe2 size={14} /> Global agency experience</span>
            </figcaption>
          </figure>

          <div className="mentor-copy mentor-copy--card" data-reveal="right">
            <p className="eyebrow">3+ years · clients across the globe</p>
            <h2>{academy.mentor.name}</h2>
            <p>{academy.mentor.bio}</p>
            <p>{academy.mentor.approach}</p>

            <div className="mentor-specs" aria-label="Specialities">
              {academy.mentor.specialities.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="cert-chips" aria-label="Certifications">
              {academy.mentor.certifications.map((item) => (
                <span className="cert-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <p className="tools-note" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <Sparkles size={16} style={{ color: 'var(--cyan)', flexShrink: 0 }} />
              <span>
                Training approach: hands-on assignments, live projects, industry tools and practical case studies.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
