import type { CSSProperties } from 'react'
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { academy } from '../../content/academy'
import { useCareers } from '../../lib/api'
import { ArrowUpRight } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function Careers() {
  const sectionRef = useRef<HTMLElement>(null)
  const orbitTimelines = useRef<gsap.core.Timeline[]>([])
  const [activeCareer, setActiveCareer] = useState<{ title: string; description: string } | null>(null)
  const { data: apiCareers } = useCareers()
  const careers = apiCareers && apiCareers.length > 0 ? apiCareers : academy.careers

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const rings = gsap.utils.toArray<HTMLElement>('.career-orbit__ring', sectionRef.current)
      const triggers: ScrollTrigger[] = []
      const timelines = rings.map((ring, index) => {
        const counterRotate = gsap.utils.toArray<HTMLElement>('.career-orbit__counter', ring)
        const timeline = gsap.timeline({ repeat: -1, paused: true })
        const direction = index === 0 ? 1 : -1
        const duration = index === 0 ? 92 : 74
        timeline.to(ring, { rotation: direction * 360, duration, ease: 'none' }, 0)
        timeline.to(counterRotate, { rotation: direction * -360, duration, ease: 'none' }, 0)
        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => self.isActive ? timeline.play() : timeline.pause(),
        })
        triggers.push(trigger)
        if (trigger.isActive) timeline.play()
        return timeline
      })
      orbitTimelines.current = timelines
      return () => {
        timelines.forEach((timeline) => timeline.kill())
        triggers.forEach((trigger) => trigger.kill())
        orbitTimelines.current = []
      }
    })
    return () => media.revert()
  }, { scope: sectionRef })

  const pauseOrbits = () => orbitTimelines.current.forEach((timeline) => timeline.pause())
  const resumeOrbits = () => {
    if (sectionRef.current && ScrollTrigger.isInViewport(sectionRef.current)) {
      orbitTimelines.current.forEach((timeline) => timeline.play())
    }
  }
  const selectCareer = (career: { title: string; description: string }) => {
    setActiveCareer(career)
    pauseOrbits()
  }
  const orbitGroups = [careers.slice(0, 4), careers.slice(4)]

  return (
    <section ref={sectionRef} className="section section--dark-alt career-section">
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

        <div
          className="career-orbit"
          aria-label="Career paths orbit around the Adgine Academy logo"
          onPointerEnter={pauseOrbits}
          onPointerLeave={() => {
            setActiveCareer(null)
            resumeOrbits()
          }}
        >
          {orbitGroups.map((group, groupIndex) => (
            <div className={`career-orbit__orbit career-orbit__orbit--${groupIndex === 0 ? 'outer' : 'inner'}`} key={groupIndex}>
              <div className="career-orbit__ring">
                {group.map((career, index) => {
                  const angle = (Math.PI * 2 * index) / group.length - Math.PI / 2
                  const radius = groupIndex === 0 ? 46 : 43
                  const style = {
                    '--orbit-x': `${50 + Math.cos(angle) * radius}%`,
                    '--orbit-y': `${50 + Math.sin(angle) * radius}%`,
                  } as CSSProperties
                  return (
                    <div className="career-orbit__node" style={style} key={career.title}>
                      <div className="career-orbit__counter">
                        <button
                          className="career-orbit__pill"
                          type="button"
                          aria-pressed={activeCareer?.title === career.title}
                          onFocus={() => selectCareer(career)}
                          onBlur={(event) => {
                            const orbit = sectionRef.current?.querySelector('.career-orbit')
                            if (!orbit?.contains(event.relatedTarget as Node | null)) {
                              setActiveCareer(null)
                              resumeOrbits()
                            }
                          }}
                          onMouseEnter={() => selectCareer(career)}
                        >
                          {career.title}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          <div className="career-orbit__center" aria-live="polite">
            <span className="career-orbit__logo-wrap">
              <img src="/brand/logo-nav.webp" alt="Adgine Creators Academy" width={480} height={177} loading="lazy" />
            </span>
            {activeCareer ? (
              <>
                <h3>{activeCareer.title}</h3>
                <p>{activeCareer.description}</p>
              </>
            ) : (
              <p>Explore a direction. Build your next move.</p>
            )}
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
