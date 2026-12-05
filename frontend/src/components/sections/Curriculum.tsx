import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion'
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

type CategoryKey = 'all' | 'strategy' | 'design-web' | 'seo-social' | 'paid-analytics' | 'ai-auto'
type SortKey = 'course' | 'name' | 'topics'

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
  onSelect,
}: {
  module: CourseModule
  index: number
  reduceMotion: boolean
  onSelect: (module: CourseModule) => void
}) {
  const cardRef = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] })
  const driftX = useTransform(scrollYProgress, [0, 1], [72, -72])
  const Icon: LucideIcon = MODULE_ICONS[(module.order - 1) % MODULE_ICONS.length] ?? Compass

  return (
    <motion.button
      ref={cardRef}
      layout
      key={module.slug}
      type="button"
      className="catalogue-card"
      data-cursor="Open"
      onClick={() => onSelect(module)}
      style={reduceMotion ? undefined : { x: driftX }}
      initial={reduceMotion ? false : { opacity: 0, y: 42, scale: 0.96, rotateX: 5 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -14, scale: 0.97 }}
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.008 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 135, damping: 22, delay: (index % 6) * 0.045, layout: { duration: 0.32 } }}
      aria-label={`Open module ${module.order}: ${module.title}`}
    >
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
    </motion.button>
  )
}

export function Curriculum() {
  const { data: apiModules } = useModules()
  const modules = apiModules && apiModules.length > 0
    ? apiModules.map((module) => module.summary.toLowerCase().includes('brochure') || module.summary.toLowerCase().includes('client confirmation')
      ? { ...module, summary: fallbackModules.find((fallback) => fallback.order === module.order)?.summary ?? module.summary }
      : module)
    : fallbackModules
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all')
  const [sortBy, setSortBy] = useState<SortKey>('course')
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
          <motion.span className="catalogue-scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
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
