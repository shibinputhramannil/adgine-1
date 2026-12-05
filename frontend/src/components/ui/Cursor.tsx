import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const interactiveSelector = 'a[href], button:not([disabled]), [role="button"], [data-cursor]'

export function Cursor() {
  const dotRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<HTMLSpanElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!media.matches || !dotRef.current || !ringRef.current || !labelRef.current) return

    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    const root = document.documentElement
    root.classList.add('custom-cursor-active')
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 })
    gsap.set(ring, { autoAlpha: 0, scale: 0.72 })

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.03, ease: 'none' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.03, ease: 'none' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.2, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.2, ease: 'power3.out' })

    const move = (event: PointerEvent) => {
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
      gsap.to(ring, { autoAlpha: 1, duration: 0.18, overwrite: true })
    }
    const activate = (element: Element | null) => {
      if (!element) return
      const action = element.getAttribute('data-cursor') ?? ''
      label.textContent = action
      gsap.to(ring, {
        width: action ? 88 : 46,
        height: action ? 40 : 46,
        scale: 1,
        duration: 0.22,
        ease: 'power3.out',
        overwrite: true,
      })
    }
    const deactivate = () => {
      label.textContent = ''
      gsap.to(ring, { width: 34, height: 34, scale: 0.82, duration: 0.2, overwrite: true })
    }
    const findInteractive = (target: EventTarget | null) =>
      target instanceof Element ? target.closest(interactiveSelector) : null
    const onPointerOver = (event: PointerEvent) => activate(findInteractive(event.target))
    const onPointerOut = (event: PointerEvent) => {
      const from = findInteractive(event.target)
      const to = findInteractive(event.relatedTarget)
      if (from === to) return
      if (to) activate(to)
      else deactivate()
    }
    const leaveViewport = () => gsap.to(ring, { autoAlpha: 0, duration: 0.18, overwrite: true })
    const down = () => gsap.to(ring, { scale: 0.72, duration: 0.12, overwrite: true })
    const up = () => gsap.to(ring, { scale: 1, duration: 0.18, overwrite: true })

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerout', onPointerOut)
    window.addEventListener('pointerover', onPointerOver)
    window.addEventListener('pointerleave', leaveViewport)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      root.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', onPointerOut)
      window.removeEventListener('pointerover', onPointerOver)
      window.removeEventListener('pointerleave', leaveViewport)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      gsap.killTweensOf([dot, ring])
    }
  }, [])

  return (
    <div className="cursor-layer" aria-hidden="true">
      <span ref={dotRef} className="cursor-dot" />
      <span ref={ringRef} className="cursor-ring"><span ref={labelRef} /></span>
    </div>
  )
}
