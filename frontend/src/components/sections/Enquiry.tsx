import { useState, type FormEvent } from 'react'
import { EnquiryError, submitEnquiry } from '../../lib/api'
import { Check, Phone, Rocket } from '../ui/Icon'
import { AnimatedHeading } from '../ui/AnimatedHeading'

interface FormState {
  name: string
  phone: string
  email: string
  course_interest: string
  preferred_time: string
  website: string
}

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  course_interest: '',
  preferred_time: '',
  website: '',
}

const phonePattern = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = Partial<Record<keyof FormState, string>>

export function Enquiry() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    const compactPhone = form.phone.replace(/[\s()-]/g, '')
    if (!phonePattern.test(compactPhone)) next.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (form.email.trim() && !emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address or leave it blank.'
    if (!form.course_interest) next.course_interest = 'Choose a course interest.'
    if (!form.preferred_time) next.preferred_time = 'Choose a preferred time to be contacted.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    setMessage('')
    try {
      await submitEnquiry({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        course_interest: form.course_interest,
        preferred_time: form.preferred_time,
        source: 'website',
        website: form.website,
      })
      setSubmittedName(form.name.trim().split(' ')[0] || 'there')
      setStatus('success')
      setForm(initial)
    } catch (error) {
      setStatus('error')
      if (error instanceof EnquiryError) {
        setMessage(error.message)
        if (error.fields) {
          const mapped: Errors = {}
          for (const key of Object.keys(error.fields) as (keyof FormState)[]) {
            if (key in initial) mapped[key] = error.fields[key].join(' ')
          }
          setErrors(mapped)
        }
      } else {
        setMessage('Something went wrong while sending your enquiry. Please try again.')
      }
    }
  }

  return (
    <section className="section section--dark" id="enquire">
      <div className="container">
        <div className="enquiry-grid">
          <div className="enquiry-copy" data-reveal="left">
            <p className="eyebrow">Your launch starts here</p>
            <AnimatedHeading className="display">
              Book a
              <br />
              <span className="grad-text">counselling call.</span>
            </AnimatedHeading>
            <p className="lede">
              Tell us a little about you. The academy will use these details to get back to you about the programme.
            </p>
            <ul className="enquiry-points">
              <li>
                <Check size={17} /> No fees, batch timings or eligibility are published on this site — ask directly.
              </li>
              <li>
                <Check size={17} /> Your enquiry is stored in the academy’s private enquiry inbox.
              </li>
            </ul>
          </div>

          <div
            className="enquiry-form enquiry-form--modern glass"
            data-reveal="right"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect()
              const x = ((event.clientX - bounds.left) / bounds.width) * 100
              const y = ((event.clientY - bounds.top) / bounds.height) * 100
              event.currentTarget.style.setProperty('--mx', `${x}%`)
              event.currentTarget.style.setProperty('--my', `${y}%`)
            }}
          >
            {status === 'success' ? (
              <div className="form-success" role="status" aria-live="polite">
                <span className="form-success__ring">
                  <Rocket size={34} />
                </span>
                <h3>We have your details, {submittedName}.</h3>
                <p>
                  Your enquiry reached the academy’s inbox. The team will contact you about fees, batches, learning
                  mode and next steps.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    setStatus('idle')
                    setMessage('')
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="enquiry-form__head">
                  <span className="enquiry-form__pill">
                    <span className="enquiry-form__dot" aria-hidden="true" />
                    1-on-1 Counselling
                  </span>
                  <span className="enquiry-form__eta">Callback within 24 hrs</span>
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="name">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={(event) => update('name', event.target.value)}
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="form-field__error" id="name-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone">
                      Phone <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(event) => update('phone', event.target.value)}
                      autoComplete="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="98765 43210"
                    />
                    {errors.phone && (
                      <p className="form-field__error" id="phone-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="email">Email (optional)</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(event) => update('email', event.target.value)}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="form-field__error" id="email-error">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="course">
                      Course interest <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="course"
                      name="course_interest"
                      value={form.course_interest}
                      onChange={(event) => update('course_interest', event.target.value)}
                      required
                      aria-invalid={Boolean(errors.course_interest)}
                      aria-describedby={errors.course_interest ? 'course-error' : undefined}
                    >
                      <option value="">Select one</option>
                      <option value="AI Integrated Digital Marketing And Graphic Design">
                        Full programme
                      </option>
                      <option value="Not sure yet - help me choose">Not sure yet - help me choose</option>
                    </select>
                    {errors.course_interest && (
                      <p className="form-field__error" id="course-error">
                        {errors.course_interest}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="preferred">
                      Best time to call <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="preferred"
                      name="preferred_time"
                      value={form.preferred_time}
                      onChange={(event) => update('preferred_time', event.target.value)}
                      required
                      aria-invalid={Boolean(errors.preferred_time)}
                      aria-describedby={errors.preferred_time ? 'preferred-error' : undefined}
                    >
                      <option value="">Select one</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                    {errors.preferred_time && (
                      <p className="form-field__error" id="preferred-error">
                        {errors.preferred_time}
                      </p>
                    )}
                  </div>
                </div>

                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    value={form.website}
                    onChange={(event) => update('website', event.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {status === 'error' && message && (
                  <p className="form-status form-status--error" role="alert">
                    {message}
                  </p>
                )}

                <div className="enquiry-form__submit">
                  <button className="btn btn--primary enquiry-submit-btn" type="submit" disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending…' : 'Request a call'}
                    <span className="btn__icon" aria-hidden="true">
                      <Phone size={16} />
                    </span>
                  </button>
                </div>

                <p className="form-fine">
                  By sending this form you agree to be contacted about the programme. We do not add you to any marketing
                  list from this site.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
