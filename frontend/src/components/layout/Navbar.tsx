import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Close, Menu } from '../ui/Icon'

const links = [
  { href: '#overview', label: 'Overview' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#simulator', label: 'Simulator' },
  { href: '#ai-lab', label: 'AI Lab' },
  { href: '#mentor', label: 'Mentor' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastScrollY = useRef(0)
  const anchorY = useRef(0)
  const lastDir = useRef<'up' | 'down' | null>(null)

  useEffect(() => {
    const startY = Math.max(0, window.scrollY)
    lastScrollY.current = startY
    anchorY.current = startY

    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      setScrolled(y > 24)

      if (open || y <= 80) {
        setHidden(false)
        anchorY.current = y
        lastDir.current = null
      } else if (y !== lastScrollY.current) {
        const dir = y > lastScrollY.current ? 'down' : 'up'
        if (dir !== lastDir.current) {
          lastDir.current = dir
          anchorY.current = lastScrollY.current
        }
        if (dir === 'down' && y - anchorY.current > 12) {
          setHidden(true)
          anchorY.current = y
        } else if (dir === 'up' && anchorY.current - y > 8) {
          setHidden(false)
          anchorY.current = y
        }
      }
      lastScrollY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${hidden && !open ? 'nav--hidden' : ''}`}>
        <div className="container nav__inner">
          <a className="brand brand--glass" href="#top" aria-label="Adgine Creators Academy — back to top">
            <img src="/brand/logo-nav.webp" alt="Adgine Creators Academy" width={480} height={177} />
          </a>

          <nav className="nav__links" aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} className="nav__link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="btn btn--primary btn--sm nav__cta" href="#enquire">
            Enquire
            <span className="btn__icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </a>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="mobile-menu__links" aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} className="mobile-menu__link" href={link.href} onClick={close} tabIndex={open ? 0 : -1}>
              {link.label}
              <ArrowUpRight size={20} />
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--primary" href="#enquire" onClick={close} tabIndex={open ? 0 : -1}>
            Book a counselling call
            <span className="btn__icon" aria-hidden="true">
              <ArrowUpRight size={16} />
            </span>
          </a>
          <p className="mobile-menu__note">
            Start building practical skills for your next opportunity.
          </p>
        </div>
      </div>
    </>
  )
}
