import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BarChart3,
  Bot,
  Compass,
  Globe,
  Megaphone,
  Palette,
  Plus,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'
import { modules as fallbackModules, type CourseModule } from '../../content/modules'
import { useModules } from '../../lib/api'
import { Close } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

gsap.registerPlugin(ScrollTrigger, useGSAP)

type CategoryKey = 'all' | 'strategy' | 'design-web' | 'seo-social' | 'paid-analytics' | 'ai-auto'
type SortKey = 'course' | 'name' | 'topics'
type CatalogueView = 'carousel' | 'grid'
type CarouselDrag = { pointerId: number; startX: number; originX: number; startScrollLeft: number; moved: boolean }

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'All Modules' },
  { key: 'strategy', label: 'Strategy & Branding' },
  { key: 'design-web', label: 'Design & Web' },
  { key: 'seo-social', label: 'SEO & Social' },
  { key: 'paid-analytics', label: 'Paid Ads & Analytics' },
  { key: 'ai-auto', label: 'AI & Automation' },
]

function getModuleCategory(order: number): Exclude<CategoryKey, 'all'> {
  if (order <= 3) return 'strategy'
  if (order === 4 || order === 5) return 'design-web'
  if (order === 6 || order === 8) return 'seo-social'
  if (order === 7 || order === 9 || order === 10 || order === 12) return 'paid-analytics'
  return 'ai-auto'
}

const MODULE_ICONS = [
  Compass,
  TrendingUp,
  Megaphone,
  Palette,
  Globe,
  Search,
  BarChart3,
  Share2,
  Megaphone,
  BarChart3,
  Bot,
  TrendingUp,
  Sparkles,
  Bot,
]

const CATEGORY_LABELS: Record<Exclude<CategoryKey, 'all'>, string> = {
  strategy: 'Strategy & branding',
  'design-web': 'Design & web',
  'seo-social': 'SEO & social',
  'paid-analytics': 'Paid media & analytics',
  'ai-auto': 'AI & automation',
}

function CatalogueModuleCard({
  module,
  index,
  reduceMotion,
  carouselMode = false,
  duplicate = false,
  onSelect,
}: {
  module: CourseModule
  index: number
  reduceMotion: boolean
  carouselMode?: boolean
  duplicate?: boolean
  onSelect: (module: CourseModule) => void
}) {
  const Icon: LucideIcon = MODULE_ICONS[(module.order - 1) % MODULE_ICONS.length] ?? Compass
  const category = getModuleCategory(module.order)
  const topics = module.topics.slice(0, 3)
  const content = carouselMode ? (
    <>
      <div className="catalogue-card__top">
        <span className="catalogue-card__index">
          <span className="catalogue-card__number">{String(module.order).padStart(2, '0')}</span>
        </span>
        <span className="catalogue-card__track">{CATEGORY_LABELS[category]}</span>
      </div>
      <span className="course-carousel-card__icon" aria-hidden="true"><Icon size={25} strokeWidth={1.8} /></span>
      <h3 className="catalogue-card__title">{module.title}</h3>
      <ul className="course-carousel-card__topics">
        {topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
      {module.topics.length > 3 && <p className="course-carousel-card__more">+{module.topics.length - 3} more topics</p>}
      <div className="catalogue-card__foot">
        <span className="catalogue-card__action">Explore syllabus <span aria-hidden="true">→</span></span>
      </div>
    </>
  ) : (
    <>
      <div className="catalogue-card__top">
        <span className="catalogue-card__index">
          <span className="catalogue-card__number">{String(module.order).padStart(2, '0')}</span>
          <span className="catalogue-card__track">{CATEGORY_LABELS[category]}</span>
        </span>
        <span className="catalogue-card__icon" aria-hidden="true"><Icon size={18} /></span>
      </div>
      <h3 className="catalogue-card__title">{module.title}</h3>
      <p className="catalogue-card__summary">{module.summary}</p>
      <div className="catalogue-card__foot">
        <span className="catalogue-card__count">{module.topics.length} {module.topics.length === 1 ? 'topic' : 'topics'}</span>
        <span className="catalogue-card__action">Explore syllabus <Plus size={14} /></span>
      </div>
    </>
  )

  if (carouselMode) {
    return (
      <button
        type="button"
        className="catalogue-card course-carousel__card"
        data-category={category}
        data-cursor="Open"
        aria-hidden={duplicate || undefined}
        tabIndex={duplicate ? -1 : 0}
        onClick={(event) => {
          if (duplicate) return
          if (event.currentTarget.closest<HTMLElement>('.course-carousel')?.dataset.suppressClick === 'true') {
            event.preventDefault()
            return
          }
          onSelect(module)
        }}
        aria-label={`Open module ${module.order}: ${module.title}`}
      >
        {content}
      </button>
    )
  }

  return (
    <motion.button
      layout
      key={module.slug}
      type="button"
      className="catalogue-card"
      data-cursor="Open"
      onClick={() => onSelect(module)}
      initial={reduceMotion ? false : { opacity: 0, y: 42, scale: 0.96, rotateX: 5 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -14, scale: 0.97 }}
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.008 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 135, damping: 22, delay: (index % 6) * 0.045, layout: { duration: 0.32 } }}
      aria-label={`Open module ${module.order}: ${module.title}`}
    >
      {content}
    </motion.button>
  )
}

export function Curriculum() {
  const { data: apiModules } = useModules()
  const modules = useMemo(() => apiModules && apiModules.length > 0
    ? apiModules.map((module) => module.summary.toLowerCase().includes('brochure') || module.summary.toLowerCase().includes('client confirmation')
      ? { ...module, summary: fallbackModules.find((fallback) => fallback.order === module.order)?.summary ?? module.summary }
      : module)
    : fallbackModules, [apiModules])
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const carouselViewportRef = useRef<HTMLDivElement>(null)
  const carouselTrackRef = useRef<HTMLDivElement>(null)
  const carouselTweenRef = useRef<gsap.core.Tween | null>(null)
  const carouselWidthRef = useRef(0)
  const carouselDragRef = useRef<CarouselDrag | null>(null)
  const carouselVisibleRef = useRef(false)
  const carouselHoverRef = useRef(false)
  const carouselFocusRef = useRef(false)
  const carouselSpeedRef = useRef(1)
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all')
  const [sortBy, setSortBy] = useState<SortKey>('course')
  const [catalogueView, setCatalogueView] = useState<CatalogueView>('carousel')
  const [selected, setSelected] = useState<CourseModule | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  const filteredModules = useMemo(() => {
    const filtered = activeCategory === 'all'
      ? [...modules]
      : modules.filter((m) => getModuleCategory(m.order) === activeCategory)

    if (sortBy === 'name') return filtered.sort((a, b) => a.title.localeCompare(b.title))
    if (sortBy === 'topics') return filtered.sort((a, b) => b.topics.length - a.topics.length || a.order - b.order)
    return filtered.sort((a, b) => a.order - b.order)
  }, [modules, activeCategory, sortBy])
  const loopEnabled = catalogueView === 'carousel' && !reduceMotion && filteredModules.length >= 4

  useEffect(() => {
    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh())
    refresh()
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => undefined)
    return () => undefined
  }, [catalogueView, filteredModules.length])

  const syncCarouselPlayback = (duration = .35) => {
    const tween = carouselTweenRef.current
    if (!tween) return
    const paused = !carouselVisibleRef.current || carouselHoverRef.current || carouselFocusRef.current || Boolean(carouselDragRef.current)
    if (paused) {
      gsap.to(tween, { timeScale: 0, duration, ease: 'power2.out', overwrite: true })
      return
    }
    if (tween.paused()) tween.play()
    gsap.to(tween, {
      timeScale: carouselSpeedRef.current,
      duration,
      ease: 'power2.out',
      overwrite: true,
    })
  }

  useGSAP(() => {
    const section = sectionRef.current
    const carousel = carouselRef.current
    const viewport = carouselViewportRef.current
    const track = carouselTrackRef.current
    if (!loopEnabled || !section || !carousel || !viewport || !track) return

    const firstOriginal = track.querySelector<HTMLElement>('.course-carousel__card:not([aria-hidden="true"])')
    const firstDuplicate = track.querySelector<HTMLElement>('.course-carousel__card[aria-hidden="true"]')
    const loopWidth = firstOriginal && firstDuplicate
      ? firstDuplicate.getBoundingClientRect().left - firstOriginal.getBoundingClientRect().left
      : 0
    if (loopWidth <= 0) return
    carouselWidthRef.current = loopWidth
    carousel.classList.add('is-looping')
    const wrapX = gsap.utils.wrap(-loopWidth, 0)
    const tween = gsap.to(track, {
      x: -loopWidth,
      duration: filteredModules.length * 6,
      repeat: -1,
      ease: 'none',
      paused: true,
      modifiers: { x: gsap.utils.unitize(wrapX) },
    })
    carouselTweenRef.current = tween

    let resetSpeed: gsap.core.Tween | null = null
    const visibility = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        carouselVisibleRef.current = self.isActive
        syncCarouselPlayback(.45)
      },
      onUpdate: (self) => {
        const velocity = Math.min(3, 1 + Math.abs(self.getVelocity()) / 1800 * 2)
        if (Math.abs(self.getVelocity()) < 90) return
        carouselSpeedRef.current = velocity
        syncCarouselPlayback(.22)
        resetSpeed?.kill()
        resetSpeed = gsap.delayedCall(.65, () => {
          carouselSpeedRef.current = 1
          syncCarouselPlayback(.8)
        })
      },
    })

    carouselVisibleRef.current = visibility.isActive
    syncCarouselPlayback(0)
    ScrollTrigger.refresh()

    return () => {
      resetSpeed?.kill()
      visibility.kill()
      tween.kill()
      carouselTweenRef.current = null
      carouselWidthRef.current = 0
      carouselVisibleRef.current = false
      carousel.classList.remove('is-looping')
      gsap.set(track, { clearProps: 'transform' })
    }
  }, { scope: sectionRef, dependencies: [loopEnabled, filteredModules], revertOnUpdate: true })

  const onCarouselPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    const viewport = carouselViewportRef.current
    const track = carouselTrackRef.current
    if (!viewport || !track) return
    carouselDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      originX: Number(gsap.getProperty(track, 'x')) || 0,
      startScrollLeft: viewport.scrollLeft,
      moved: false,
    }
    carouselTweenRef.current?.pause()
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* pointer capture can be unavailable */ }
  }

  const onCarouselPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = carouselDragRef.current
    const viewport = carouselViewportRef.current
    const track = carouselTrackRef.current
    if (!drag || drag.pointerId !== event.pointerId || !viewport || !track) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 6) {
      drag.moved = true
      if (carouselRef.current) carouselRef.current.dataset.suppressClick = 'true'
    }
    if (carouselRef.current?.classList.contains('is-looping')) {
      const width = carouselWidthRef.current
      if (width > 0) gsap.set(track, { x: gsap.utils.wrap(-width, 0)(drag.originX + delta) })
    } else {
      viewport.scrollLeft = drag.startScrollLeft - delta
    }
  }

  const finishCarouselPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = carouselDragRef.current
    const track = carouselTrackRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    carouselDragRef.current = null
    if (drag.moved && carouselRef.current) {
      carouselRef.current.dataset.suppressClick = 'true'
      window.setTimeout(() => {
        if (carouselRef.current) delete carouselRef.current.dataset.suppressClick
      }, 120)
    }
    if (track && carouselRef.current?.classList.contains('is-looping')) {
      const width = carouselWidthRef.current
      const x = Number(gsap.getProperty(track, 'x')) || 0
      if (width > 0 && carouselTweenRef.current) {
        const progress = (Math.abs(x) % width) / width
        carouselTweenRef.current.progress(progress)
      }
    }
    syncCarouselPlayback(.5)
  }

  useEffect(() => {
    if (!selected) return
    lastFocused.current = document.activeElement as HTMLElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      lastFocused.current?.focus()
    }
  }, [selected])

  return (
    <section ref={sectionRef} className="section section--dark curriculum-section" id="curriculum">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <p className="eyebrow">Course Catalogue</p>
            <AnimatedHeading className="display">
              Explore the{' '}
              <span className="grad-text">curriculum.</span>
            </AnimatedHeading>
          </div>
          <div className="section-head__copy" data-reveal>
            <p>
              Explore the course modules, filter by learning track, and open a card to view its topic syllabus.
            </p>
          </div>
        </div>

        <div className="catalogue-toolbar" data-reveal>
          <div className="catalogue-view-toggle" role="group" aria-label="Catalogue view">
            <button
              type="button"
              className={`catalogue-view-toggle__button ${catalogueView === 'carousel' ? 'is-active' : ''}`}
              aria-pressed={catalogueView === 'carousel'}
              onClick={() => setCatalogueView('carousel')}
            >
              Carousel
            </button>
            <button
              type="button"
              className={`catalogue-view-toggle__button ${catalogueView === 'grid' ? 'is-active' : ''}`}
              aria-pressed={catalogueView === 'grid'}
              onClick={() => setCatalogueView('grid')}
            >
              Grid
            </button>
          </div>
          <div className="catalogue-tabs" role="tablist" aria-label="Filter curriculum by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`catalogue-tab ${activeCategory === cat.key ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <p className="catalogue-results" aria-live="polite">
            Showing <strong>{filteredModules.length}</strong> {filteredModules.length === 1 ? 'module' : 'modules'}
          </p>
          <label className="catalogue-sort">
            <span>Sort</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortKey)} aria-label="Sort modules">
              <option value="course">Course order</option>
              <option value="name">Name A–Z</option>
              <option value="topics">Most topics</option>
            </select>
          </label>
        </div>

        {catalogueView === 'carousel' ? (
          <div
            className={`course-carousel${loopEnabled ? ' is-looping' : ' is-static'}`}
            ref={carouselRef}
            data-reveal="none"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse') return
              carouselHoverRef.current = true
              syncCarouselPlayback(.35)
            }}
            onPointerLeave={() => {
              carouselHoverRef.current = false
              syncCarouselPlayback(.5)
            }}
            onFocusCapture={() => {
              carouselFocusRef.current = true
              syncCarouselPlayback(.3)
            }}
            onBlurCapture={(event) => {
              if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
              carouselFocusRef.current = false
              syncCarouselPlayback(.5)
            }}
          >
            <div
              className={`course-carousel__viewport${reduceMotion ? ' is-reduced-motion' : ''}`}
              ref={carouselViewportRef}
              onPointerDown={onCarouselPointerDown}
              onPointerMove={onCarouselPointerMove}
              onPointerUp={finishCarouselPointer}
              onPointerCancel={finishCarouselPointer}
            >
              <div className="course-carousel__track" ref={carouselTrackRef}>
                {filteredModules.map((module, index) => (
                  <CatalogueModuleCard
                    key={`real-${module.slug}`}
                    module={module}
                    index={index}
                    carouselMode
                    reduceMotion={Boolean(reduceMotion)}
                    onSelect={setSelected}
                  />
                ))}
                {loopEnabled && filteredModules.map((module, index) => (
                  <CatalogueModuleCard
                    key={`clone-${module.slug}`}
                    module={module}
                    index={index}
                    carouselMode
                    duplicate
                    reduceMotion={false}
                    onSelect={() => undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <motion.div layout className="catalogue-grid">
            <AnimatePresence mode="popLayout">
              {filteredModules.map((module, index) => (
                <CatalogueModuleCard
                  key={module.slug}
                  module={module}
                  index={index}
                  reduceMotion={Boolean(reduceMotion)}
                  onSelect={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {selected && (
        <div className="modal" role="presentation" onClick={() => setSelected(null)}>
          <div
            className="modal__panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal__head">
              <div>
                <p className="eyebrow">Module {String(selected.order).padStart(2, '0')}</p>
                <h3 id="modal-title">{selected.title}</h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="modal__close"
                aria-label="Close module details"
                onClick={() => setSelected(null)}
              >
                <Close size={18} />
              </button>
            </div>
            <p className="modal__sub">{selected.summary}</p>
            <ul className="modal__list">
              {selected.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}
