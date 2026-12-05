import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

function canShowPreloader() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (window.sessionStorage.getItem('adgine-launch-seen') === '1') return false
    window.sessionStorage.setItem('adgine-launch-seen', '1')
  } catch {
    // Storage may be unavailable; keep this visit usable and still show the brief intro.
  }
  return true
}

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(canShowPreloader)

  useGSAP(() => {
    if (!visible || !overlayRef.current || !counterRef.current) return
    const paths = gsap.utils.toArray<SVGPathElement>('.preloader-logo__path', overlayRef.current)
    paths.forEach((path) => {
      const length = path.getTotalLength()
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
    })

    const counter = { value: 0 }
    const timeline = gsap.timeline({ onComplete: () => setVisible(false) })
    timeline.to(paths, { strokeDashoffset: 0, duration: 0.66, stagger: 0.08, ease: 'power2.out' }, 0)
    timeline.to(counter, {
      value: 100,
      duration: 1.02,
      ease: 'power1.out',
      onUpdate: () => {
        if (counterRef.current) counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
      },
    }, 0.06)
    timeline.to(overlayRef.current, { yPercent: -100, duration: 0.4, ease: 'power4.inOut' }, 1.08)
    return () => timeline.kill()
  }, { dependencies: [visible], revertOnUpdate: true })

  if (!visible) return null

  return (
    <div ref={overlayRef} className="preloader" role="status" aria-label="Loading Adgine Creators Academy">
      <div className="preloader__mark">
        <svg className="preloader-logo" viewBox="0 0 128 128" aria-hidden="true">
          <path className="preloader-logo__path" d="M8 75c8-18 21-34 38-46 14-10 31-16 52-19 9-1 16 8 13 17l-7 21c-2 6-8 10-14 9-14-1-25 2-35 9-10 7-17 17-23 32-4 10-17 12-23 4-5-7-5-18-1-27Z" />
          <path className="preloader-logo__path" d="M32 98c9-18 22-33 40-44 9-6 18-10 29-13 9-3 17 6 14 15l-6 19c-2 6-8 10-14 9-8 0-15 3-22 8-8 6-14 15-19 26-4 9-16 11-22 3-5-6-4-16 0-23Z" />
          <path className="preloader-logo__path" d="M65 113c9-17 18-29 31-39 9-7 18-12 27-16 8-4 17 4 14 13l-6 19c-2 6-8 10-15 9-8 0-15 4-22 10-6 5-11 12-15 20-5 8-17 8-21 0-3-5-1-11 2-16Z" />
        </svg>
        <span className="preloader__wordmark">ADGINE</span>
      </div>
      <span ref={counterRef} className="preloader__counter">000</span>
    </div>
  )
}
