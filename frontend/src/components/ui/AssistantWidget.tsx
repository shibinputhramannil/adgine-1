import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react'
import './assistant-fix.css'
import { academy } from '../../content/academy'

type ChatMessage = { id: number; role: 'assistant' | 'user'; text: string }

const quickQuestions = [academy.faqs[0], academy.faqs[2], academy.faqs[6]]
const questionMatchers = [
  /course|duration|long|month|hours|time/,
  /module|curriculum|topic|syllabus/,
  /learn|what.*study|content|subject/,
  /trainer|teacher|mentor|teach/,
  /certificate|certification/,
  /placement|internship|job|career/,
  /fee|price|batch|timing|mode|eligibility|online|offline/,
]

function getAnswer(question: string) {
  const normalized = question.toLowerCase()
  const matchIndex = questionMatchers.findIndex((matcher) => matcher.test(normalized))
  if (matchIndex >= 0) return academy.faqs[matchIndex].answer

  return 'I can help with course length, curriculum, the trainer, certificates, placement support and enrolment details. I don’t have a confirmed answer to that yet; send an enquiry and the academy can follow up.'
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi! I can help with the course, curriculum, certificates and more. What would you like to know?',
    },
  ])
  const nextId = useRef(2)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    endRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'end' })
  }, [messages, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const ask = (question: string) => {
    const clean = question.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: 'user', text: clean },
      { id: nextId.current++, role: 'assistant', text: getAnswer(clean) },
    ])
    setDraft('')
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    ask(draft)
  }

  return (
    <div className="assistant-widget">
      {open && (
        <section className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
          <header className="assistant-panel__head">
            <span className="assistant-panel__avatar"><Sparkles size={21} aria-hidden="true" /></span>
            <div className="assistant-panel__identity">
              <h2 id="assistant-title">Adgine Assistant</h2>
              <p><span className="assistant-panel__online" /> Course &amp; programme guide</p>
            </div>
            <button className="assistant-panel__close" type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </header>

          <div className="assistant-panel__messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <article className={`assistant-message assistant-message--${message.role}`} key={message.id}>
                {message.role === 'assistant' && <Sparkles size={13} aria-hidden="true" />}
                <p>{message.text}</p>
              </article>
            ))}
            {messages.length === 1 && (
              <div className="assistant-panel__suggestions" aria-label="Suggested questions">
                {quickQuestions.map((faq) => (
                  <button key={faq.question} type="button" onClick={() => ask(faq.question)}>
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="assistant-panel__composer" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="assistant-message">Ask about Adgine Academy</label>
            <input
              id="assistant-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about the course…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()}>
              <Send size={16} />
            </button>
          </form>
          <a className="assistant-panel__enquire" href="#enquire" onClick={() => setOpen(false)}>
            Need a personal answer? Enquire with the academy <ArrowUpRight size={14} />
          </a>
        </section>
      )}

      <button
        className={`assistant-launcher ${open ? 'assistant-launcher--open' : ''}`}
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close Adgine assistant' : 'Open Adgine assistant'}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={21} /> : <Sparkles className="assistant-launcher__spark" size={22} aria-hidden="true" />}
        {!open && <span className="assistant-launcher__label">Ask Adgine</span>}
      </button>
    </div>
  )
}
