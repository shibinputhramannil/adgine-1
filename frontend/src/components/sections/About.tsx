import { useState } from 'react'
import { academy } from '../../content/academy'
import { AnimatedHeading } from '../ui/AnimatedHeading'

export function About() {
  const [active, setActive] = useState(0)
  const current = academy.keycaps[active]

  return (
    <section className="section section--paper-deep about-section" id="about">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Built inside an agency</p>
            <AnimatedHeading className="display display--light">
              Press the keys.
              <br />
              <span className="grad-text">Learn the work.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Adgine is a next-generation AI-integrated digital marketing institute built on real agency experience —
              combining practical training, live projects and industry-focused learning.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div data-reveal="left">
            <div className={`keyboard keyboard--step-${active}`} role="group" aria-label="Three ways Adgine teaches">
              {academy.keycaps.map((cap, index) => (
                <button
                  key={cap.key}
                  className={`keycap keycap--${cap.tone}`}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <span>{cap.key}</span>
                  {cap.label}
                </button>
              ))}
            </div>
            <div className="keycap-fact" aria-live="polite" key={current.key}>
              <p>
                <strong>{current.key}</strong>
                {current.fact}
              </p>
            </div>
          </div>

          <div className="about-copy" data-reveal="right">
            <p>{academy.about}</p>
            <p>
              The goal is not another certificate on a wall. It is a portfolio, a campaign mindset and the confidence to
              walk into a role, freelance brief or your own venture with proof of what you can do.
            </p>
            <div className="about-pills">
              <span className="pill">Agency-based training</span>
              <span className="pill">Live campaigns</span>
              <span className="pill">Internship exposure</span>
              <span className="pill">Placement support</span>
              <span className="pill">AI-integrated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
