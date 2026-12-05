import { useState } from 'react'
import { academy } from '../../content/academy'
import { Plus } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

export function Faq() {
  const faqs = academy.faqs
  const [open, setOpen] = useState(0)

  return (
    <section className="section section--light" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div data-reveal="left">
            <p className="eyebrow">Questions</p>
            <AnimatedHeading className="display display--light">
              Clear answers.
              <br />
              <span className="grad-text">No guesswork.</span>
            </AnimatedHeading>
            <p className="lede">
              Find answers about the programme, learning experience and your next steps.
            </p>
            <p className="faq-note">
              <strong>Still deciding?</strong> Send an enquiry and ask about fees, batch timings, learning mode,
              eligibility and placement support directly.
            </p>
            <p style={{ marginTop: '1rem' }}>
              <a className="text-link" href="#enquire">
                Ask the academy <Plus size={15} />
              </a>
            </p>
          </div>

          <div className="faq-list" data-reveal="right">
            {faqs.map((faq, index) => {
              const isOpen = open === index
              const panelId = `faq-panel-${index}`
              const triggerId = `faq-trigger-${index}`
              return (
                <div className="faq-item" key={faq.question}>
                  <h3 style={{ margin: 0 }}>
                    <button
                      id={triggerId}
                      className="faq-trigger"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : index)}
                    >
                      {faq.question}
                      <span className="faq-trigger__icon" aria-hidden="true">
                        <Plus size={16} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-panel"
                    id={panelId}
                    data-open={isOpen}
                    role="region"
                    aria-labelledby={triggerId}
                  >
                    <div className="faq-panel__inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
