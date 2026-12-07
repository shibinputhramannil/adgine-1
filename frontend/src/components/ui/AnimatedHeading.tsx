import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from 'react'
import './shine.css'

type AnimatedHeadingProps = {
  as?: 'h1' | 'h2'
  className?: string
  animateOnMount?: boolean
  children: ReactNode
}

function accessibleText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(accessibleText).join(' ')
  if (isValidElement<{ children?: ReactNode }>(node)) {
    if (node.type === 'br') return ' '
    return accessibleText(node.props.children)
  }
  return ''
}

function animateText(node: ReactNode, index: { value: number }): ReactNode {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node).split(/(\s+)/u).map((part) => {
      if (!part) return null
      if (/^\s+$/u.test(part)) return part
      const wordKey = index.value++
      return (
        <span className="letter-stagger__word" key={`word-${wordKey}`}>
          {Array.from(part).map((character) => {
            const letterKey = index.value++
            return <span className="letter-stagger__char" key={`letter-${letterKey}`} style={{ '--letter-index': letterKey } as CSSProperties}>{character}</span>
          })}
        </span>
      )
    })
  }
  if (Array.isArray(node)) return node.map((child) => animateText(child, index))
  if (isValidElement<{ children?: ReactNode }>(node)) {
    if (node.type === 'br') return node
    return cloneElement(node, undefined, animateText(node.props.children, index))
  }
  return node
}

export function AnimatedHeading({ as = 'h2', className, animateOnMount = false, children }: AnimatedHeadingProps) {
  const Tag = as
  const label = accessibleText(Children.toArray(children)).replace(/\s+/g, ' ').trim()
  const index = { value: 0 }
  return (
    <Tag className={`${className ?? ''} letter-stagger${animateOnMount ? ' is-visible' : ''}`} aria-label={label}>
      <span className="letter-stagger__visual" aria-hidden="true">{animateText(children, index)}</span>
    </Tag>
  )
}
