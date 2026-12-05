import { useEffect, useMemo, useRef, useState } from 'react'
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
type CatalogueView = 'map' | 'grid'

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
  mapMode = false,
  onSelect,
  onMapFocus,
}: {
  module: CourseModule
  index: number
  reduceMotion: boolean
  mapMode?: boolean
  onSelect: (module: CourseModule) => void
  onMapFocus?: (index: number) => void
}) {
  const Icon: LucideIcon = MODULE_ICONS[(module.order - 1) % MODULE_ICONS.length] ?? Compass
  const content = (
    <>
      <div className="catalogue-card__top">
        <span className="catalogue-card__index">
          <span className="catalogue-card__number">{String(module.order).padStart(2, '0')}</span>
          <span className="catalogue-card__track">{CATEGORY_LABELS[getModuleCategory(module.order)]}</span>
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

  if (mapMode) {
    return (
      <button
        type="button"
        className="catalogue-card mission-map__card"
        data-cursor="Open"
        onClick={() => onSelect(module)}
        onFocus={() => onMapFocus?.(index)}
        aria-label={`Open module ${module.order}: ${module.title}`}
      >
        <span className="mission-map__card-inner">{content}</span>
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
  const mapRef = useRef<HTMLDivElement>(null)
  const mapViewportRef = useRef<HTMLDivElement>(null)
  const mapTrackRef = useRef<HTMLDivElement>(null)
  const mapProgressRef = useRef<HTMLSpanElement>(null)
  const mapStageRef = useRef<HTMLSpanElement>(null)
  const mapTriggerRef = useRef<ScrollTrigger | null>(null)
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all')
  const [sortBy, setSortBy] = useState<SortKey>('course')
  const [compactLayout, setCompactLayout] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const [catalogueView, setCatalogueView] = useState<CatalogueView>(() => (
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'grid' : 'map'
  ))
  const [selected, setSelected] = useState<CourseModule | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const syncLayout = () => {
      setCompactLayout(media.matches)
      if (media.matches) setCatalogueView('grid')
    }
    syncLayout()
    media.addEventListener('change', syncLayout)
    return () => media.removeEventListener('change', syncLayout)
  }, [])

  useEffect(() => {
    if (reduceMotion) setCatalogueView('grid')
  }, [reduceMotion])

  const filteredModules = useMemo(() => {
    const filtered = activeCategory === 'all'
      ? [...modules]
      : modules.filter((m) => getModuleCategory(m.order) === activeCategory)

    if (sortBy === 'name') return filtered.sort((a, b) => a.title.localeCompare(b.title))
    if (sortBy === 'topics') return filtered.sort((a, b) => b.topics.length - a.topics.length || a.order - b.order)
    return filtered.sort((a, b) => a.order - b.order)
  }, [modules, activeCategory, sortBy])

  useEffect(() => {
    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh())
    refresh()
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => undefined)
    return () => undefined
  }, [catalogueView, filteredModules.length])

  useGSAP(() => {
    if (catalogueView !== 'map' || compactLayout || reduceMotion || filteredModules.length === 0 || !mapRef.current || !mapViewportRef.current || !mapTrackRef.current) return

    const map = mapRef.current
    const viewport = mapViewportRef.current
    const track = mapTrackRef.current
    const cards = gsap.utils.toArray<HTMLElement>('.mission-map__card', track)
    const updateCentreCard = () => {
      const centre = viewport.getBoundingClientRect().left + viewport.clientWidth / 2
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        const distance = Math.abs(rect.left + rect.width / 2 - centre)
        const influence = Math.max(0, 1 - distance / (rect.width * 1.12))
        gsap.set(card, {
          scale: 1 + influence * 0.05,
          zIndex: Math.round(influence * 10),
          boxShadow: `0 22px 50px rgba(1, 10, 28, ${0.24 + influence * 0.22}), 0 0 ${influence * 34}px rgba(41, 192, 238, ${influence * 0.72})`,
        })
      })
    }

    const refreshRail = (progress: number) => {
      if (mapProgressRef.current) mapProgressRef.current.style.transform = `scaleX(${progress})`
      if (mapStageRef.current) {
        const stage = Math.min(cards.length, Math.max(1, Math.round(progress * Math.max(cards.length - 1, 0)) + 1))
        mapStageRef.current.textContent = `Stage ${String(stage).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`
      }
      updateCentreCard()
    }

    const padding = Math.max(0, window.innerWidth - viewport.clientWidth)
    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + padding)
    // Measure the cards themselves, not the centring padding on the track. Otherwise even
    // 2 filtered cards look "too wide" and the section pins with nothing to scroll.
    map.classList.remove('is-static')
    const first = cards[0]
    const last = cards[cards.length - 1]
    const contentWidth = first && last ? last.offsetLeft + last.offsetWidth - first.offsetLeft : 0
    const shouldPin = contentWidth > viewport.clientWidth - 48 && getDistance() > 50
    map.classList.toggle('is-static', !shouldPin)
    if (!shouldPin) {
      mapTriggerRef.current = null
      gsap.set(track, { x: 0 })
      refreshRail(0)
      return
    }

    const horizontal = gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
      scrollTrigger: {
        id: 'curriculum-mission-map',
        trigger: map,
        pin: true,
        scrub: true,
        start: 'top top+=84px',
        end: () => `+=${Math.max(window.innerHeight * 1.15, getDistance() * 1.25)}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => refreshRail(self.progress),
        onRefresh: (self) => refreshRail(self.progress),
      },
    })
    mapTriggerRef.current = horizontal.scrollTrigger ?? null

    refreshRail(0)
    return () => {
      mapTriggerRef.current = null
      horizontal.kill()
      map.classList.remove('is-static')
    }
  }, { scope: mapRef, dependencies: [catalogueView, compactLayout, reduceMotion, filteredModules.length, activeCategory, sortBy] })

  const focusMapCard = (index: number) => {
    // Focusing a card makes the browser scroll the overflow-hidden viewport sideways,
    // which shifts the whole map off its GSAP position. Undo that first.
    if (mapViewportRef.current) mapViewportRef.current.scrollLeft = 0
    const trigger = mapTriggerRef.current
    if (!trigger || filteredModules.length < 2) return
    const progress = index / (filteredModules.length - 1)
    const top = trigger.start + (trigger.end - trigger.start) * progress
    window.scrollTo({ top, behavior: 'smooth' })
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

        <div className={`catalogue-toolbar${catalogueView === 'map' && !reduceMotion && !compactLayout ? ' catalogue-toolbar--map' : ''}`} data-reveal>
          <div className="catalogue-view-toggle" role="group" aria-label="Catalogue view">
            <button
              type="button"
              className={`catalogue-view-toggle__button ${catalogueView === 'map' ? 'is-active' : ''}`}
              aria-pressed={catalogueView === 'map'}
              disabled={Boolean(reduceMotion) || compactLayout}
              onClick={() => setCatalogueView('map')}
            >
              Mission Map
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

        {catalogueView === 'map' && !reduceMotion && !compactLayout ? (
          <div className="mission-map" ref={mapRef} data-reveal="none">
            <div className="mission-map__rail" aria-live="polite">
              <span className="mission-map__rail-fill" ref={mapProgressRef} aria-hidden="true" />
              <span className="mission-map__stage" ref={mapStageRef}>Stage 01 / {String(filteredModules.length).padStart(2, '0')}</span>
            </div>
            <div className="mission-map__viewport" ref={mapViewportRef}>
              <div className="mission-map__route" aria-hidden="true" />
              <div className="mission-map__track" ref={mapTrackRef}>
                {filteredModules.map((module, index) => (
                  <CatalogueModuleCard
                    key={module.slug}
                    module={module}
                    index={index}
                    mapMode
                    reduceMotion={false}
                    onSelect={setSelected}
                    onMapFocus={focusMapCard}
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
