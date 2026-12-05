import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function setupLenisScroll() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lenis = reducedMotion
    ? null
    : new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
      })

  const onScroll = () => ScrollTrigger.update()
  const tick = (time: number) => lenis?.raf(time * 1000)

  if (lenis) {
    lenis.on('scroll', onScroll)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }

  const onAnchorClick = (event: MouseEvent) => {
    const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
    const hash = target?.getAttribute('href')
    if (!hash || hash === '#') return
    const element = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!element) return

    event.preventDefault()
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    if (lenis) {
      lenis.scrollTo(element, { offset: -84 })
    } else {
      window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 84)
    }
  }

  document.addEventListener('click', onAnchorClick)

  return () => {
    document.removeEventListener('click', onAnchorClick)
    if (lenis) {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }
}
