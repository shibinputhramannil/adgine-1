import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, Route, Routes } from 'react-router-dom'
import Lenis from 'lenis'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { AiLab } from './components/sections/AiLab'
import { Benefits } from './components/sections/Benefits'
import { Careers } from './components/sections/Careers'
import { Certifications } from './components/sections/Certifications'
import { Curriculum } from './components/sections/Curriculum'
import { Enquiry } from './components/sections/Enquiry'
import { Faq } from './components/sections/Faq'
import { Gap } from './components/sections/Gap'
import { Hero } from './components/sections/Hero'
import { Journey } from './components/sections/Journey'
import { Mentor } from './components/sections/Mentor'
import { Simulator } from './components/sections/Simulator'
import { Tools } from './components/sections/Tools'
import { BackgroundLayer } from './components/ui/BackgroundLayer'
import { AssistantWidget } from './components/ui/AssistantWidget'
import { ScrollProgressBar } from './components/ui/MotionBits'
import { academy } from './content/academy'
import { useRevealObserver } from './hooks/useMotion'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      name: academy.shortName,
      description:
        'AI-integrated digital marketing and graphic design institute built on real agency experience, based in Kerala, India.',
      areaServed: 'IN',
      knowsAbout: [
        'Digital marketing',
        'Graphic design',
        'Search engine optimisation',
        'Google Ads',
        'Meta Ads',
        'Marketing analytics',
        'Generative AI',
      ],
    },
    {
      '@type': 'Course',
      name: academy.courseTitle,
      description:
        'A three-month, 300+ hour practical programme covering digital marketing strategy, graphic design, WordPress, SEO, Google Ads, Meta Ads, analytics, automation and generative AI.',
      provider: {
        '@type': 'EducationalOrganization',
        name: academy.shortName,
      },
      educationalCredentialAwarded: 'Certificate of Completion',
      timeRequired: 'P3M',
    },
  ],
}

function Home() {
  useRevealObserver()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!target) return
      const hash = target.getAttribute('href')
      if (!hash || hash === '#') return
      const el = document.querySelector(hash)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -84 })
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onAnchorClick)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Helmet>
        <title>Adgine Creators Academy — Impact, Not Impressions</title>
        <meta
          name="description"
          content="AI Integrated Digital Marketing and Graphic Design in Kerala. A 3-month, agency-built programme with live projects, mentorship, SEO, Google Ads, Meta Ads, analytics and AI."
        />
        <meta property="og:title" content="Adgine Creators Academy — Impact, Not Impressions" />
        <meta
          property="og:description"
          content="A 3-month AI-integrated digital marketing and graphic design programme built inside a real agency."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Adgine Creators Academy — Impact, Not Impressions" />
        <meta
          name="twitter:description"
          content="AI Integrated Digital Marketing and Graphic Design — live projects, real campaigns and agency mentorship."
        />
        <meta name="twitter:image" content="/og-image.png" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgressBar />
      <BackgroundLayer />
      <Navbar />
      <main id="main">
        <Hero />
        <Gap />
        <About />
        <Benefits />
        <Journey />
        <Curriculum />
        <Simulator />
        <AiLab />
        <Tools />
        <Mentor />
        <Certifications />
        <Careers />
        <Faq />
        <Enquiry />
      </main>
      <AssistantWidget />
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found — Adgine Creators Academy</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="not-found">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          Off course
        </p>
        <h1 className="display">404</h1>
        <p className="lede" style={{ marginInline: 'auto' }}>
          That page is not part of this launch sequence.
        </p>
        <div>
          <Link className="btn btn--primary" to="/">
            Back to launchpad
          </Link>
        </div>
      </main>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
