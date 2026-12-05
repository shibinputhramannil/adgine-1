import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from '../ui/Icon'
import { CONTACT } from '../../content/academy'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const nav = [
  { href: '#overview', label: 'Overview' },
  { href: '#about', label: 'About' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#simulator', label: 'Campaign simulator' },
  { href: '#ai-lab', label: 'AI Lab' },
]

const more = [
  { href: '#mentor', label: 'Mentor' },
  { href: '#faq', label: 'FAQ' },
  { href: '#enquire', label: 'Enquire' },
]

const contactLinks = [
  { label: 'WhatsApp', value: CONTACT.whatsapp, href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}` },
  { label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'Instagram', value: CONTACT.instagram, href: CONTACT.instagram },
].filter((contact) => contact.value !== 'TODO')

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const word = wordRef.current
      if (!word) return
      gsap.fromTo(
        word,
        { backgroundSize: '250% 100%, 0% 100%', y: 40, autoAlpha: 0.4 },
        {
          backgroundSize: '250% 100%, 100% 100%',
          y: 0,
          autoAlpha: 1,
          duration: 1.6,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: word, start: 'top bottom', once: true },
          onComplete: () => {
            word.classList.add('is-live')
          },
        },
      )
    })
    return () => media.revert()
  }, { scope: footerRef })

  return (
    <footer ref={footerRef} className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a className="footer__brand brand--glass" href="#top" aria-label="Adgine Creators Academy — back to top">
              <img src="/brand/logo-footer.webp" alt="Adgine Creators Academy" width={1100} height={405} loading="lazy" />
            </a>
            <p className="footer__blurb">
              AI Integrated Digital Marketing &amp; Graphic Design, built on real agency experience in Kerala.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer__links">
              {nav.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>More</h4>
            <div className="footer__links">
              {more.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="footer__note">
          Talk to us — use the enquiry form and our team will call you back.
          {contactLinks.length > 0 && (
            <>
              {' '}
              {contactLinks.map((contact, index) => (
                <span key={contact.label}>
                  {index > 0 ? ' · ' : ' '}
                  <a className="text-link" href={contact.href}>{contact.label}</a>
                </span>
              ))}
            </>
          )}
        </p>

        <div ref={wordRef} className="footer__word" aria-hidden="true">
          ADGINE
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Adgine Creators Academy · Kerala, India</span>
          <a href="#top">
            Back to top <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
