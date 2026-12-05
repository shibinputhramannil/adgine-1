import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

function canShowPreloader() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 900px)').matches) return false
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
    const logo = overlayRef.current.querySelector<HTMLImageElement>('.preloader-logo')
    if (!logo) return

    const counter = { value: 0 }
    const timeline = gsap.timeline({ onComplete: () => setVisible(false) })
    timeline.fromTo(logo, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.66, ease: 'power2.out' }, 0)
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
        <img className="preloader-logo" src="/brand/logo-mark.webp" alt="" width="118" height="153" decoding="async" />
        <span className="preloader__wordmark">ADGINE</span>
      </div>
      <span ref={counterRef} className="preloader__counter">000</span>
    </div>
  )
}
