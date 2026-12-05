import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useInView, useReducedMotion } from '../../hooks/useMotion'

interface CounterProps {
  value: number
  suffix?: string
  pad?: number
  duration?: number
}

export function Counter({ value, suffix = '', pad = 0, duration = 1200 }: CounterProps) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const [display, setDisplay] = useState(reduced ? value : 0)
  const frame = useRef(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setDisplay(value)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [inView, reduced, value, duration])

  return (
    <span ref={ref}>
      {pad > 0 ? String(display).padStart(pad, '0') : display}
      {suffix}
    </span>
  )
}

interface GlowCardProps {
  children: ReactNode
  className?: string
  as?: 'article' | 'div'
}

export function GlowCard({ children, className = '', as = 'article' }: GlowCardProps) {
  const ref = useRef<HTMLElement | null>(null)
  const Tag = as

  const onMove = (event: PointerEvent<HTMLElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    node.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag ref={ref as never} className={`glow-card ${className}`} onPointerMove={onMove}>
      {children}
    </Tag>
  )
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}
