import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { ArrowUpRight } from './Icon'

type Variant = 'primary' | 'ghost' | 'dark' | 'outline-dark'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  icon?: ReactNode
  slim?: boolean
}

interface LinkProps extends BaseProps {
  href: string
  download?: boolean | string
  target?: string
  rel?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

interface ButtonProps extends BaseProps {
  href?: undefined
  type?: 'button' | 'submit'
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  disabled?: boolean
}

export function MagneticButton(props: LinkProps | ButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      const distance = Math.hypot(dx, dy)
      if (distance > 110) {
        node.style.transform = ''
        return
      }
      const strength = Math.max(0, 1 - distance / 110)
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        node.style.transform = `translate(${dx * 0.12 * strength}px, ${dy * 0.12 * strength}px)`
      })
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      node.style.transform = ''
    }

    node.addEventListener('pointermove', onMove)
    node.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      node.removeEventListener('pointermove', onMove)
      node.removeEventListener('pointerleave', reset)
    }
  }, [])

  const classes = [
    'btn',
    `btn--${props.variant ?? 'primary'}`,
    props.slim ? 'btn--sm' : '',
    props.className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {props.children}
      <span className="btn__icon" aria-hidden="true">
        {props.icon ?? <ArrowUpRight size={16} />}
      </span>
    </>
  )

  if ('href' in props && props.href) {
    return (
      <a
        ref={ref}
        className={classes}
        href={props.href}
        download={props.download}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
      >
        {content}
      </a>
    )
  }

  const buttonProps = props as ButtonProps

  return (
    <button
      ref={ref}
      className={classes}
      type={buttonProps.type ?? 'button'}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
    >
      {content}
    </button>
  )
}
