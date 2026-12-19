import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { profile } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'
import { ArrowRightIcon, CheckIcon, GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from './icons'

/*
  Contact form delivery:
  Messages are sent directly to profile.email through FormSubmit's AJAX
  endpoint (no backend or account needed). The FIRST submission to a new
  address triggers an "Activate Form" email to the inbox owner — the form
  is only live after that link is clicked once. After activation,
  FormSubmit emails a random-string alias; swap it into the endpoint URL
  below so the raw email address is not in the page source. See README.md.
*/

type ContactField = 'name' | 'email' | 'subject' | 'message'

type ContactValues = Record<ContactField, string>

type ContactErrors = Partial<Record<ContactField, string>>

type FormStatus = 'idle' | 'sending' | 'sent' | 'activation' | 'error'

const initialValues: ContactValues = { name: '', email: '', subject: '', message: '' }

function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10)
    errors.message = 'Please write a little more (at least 10 characters).'
  return errors
}

const inputClass = (hasError: boolean): string =>
  `min-h-12 w-full rounded-xl border bg-white/70 px-4 py-3 text-base text-ink placeholder:text-smoke/70 transition focus:border-accent focus:outline-none ${
    hasError ? 'border-red-700' : 'border-line'
  }`

export default function Contact() {
  const [values, setValues] = useState<ContactValues>(initialValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')

  const update =
    (field: ContactField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0] as ContactField
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          _subject: `Portfolio: ${values.subject.trim()}`,
          message: values.message.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      })
      const data: unknown = await response.json().catch(() => null)
      const result =
        data && typeof data === 'object'
          ? (data as { success?: unknown; message?: unknown })
          : {}
      const message = typeof result.message === 'string' ? result.message : ''
      // FormSubmit returns HTTP 200 even for failures, and `success`
      // arrives as the string "true"/"false" — check both carefully.
      if (/activat/i.test(message)) {
        setStatus('activation')
        return
      }
      if (result.success === true || result.success === 'true') {
        setStatus('sent')
        setValues(initialValues)
        return
      }
      setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const fields: Array<{
    name: Exclude<ContactField, 'message'>
    label: string
    type: string
    autoComplete: string
    placeholder: string
  }> = [
    { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name', placeholder: 'Your name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      autoComplete: 'off',
      placeholder: 'Job opportunity / Freelance project',
    },
  ]

  return (
    <section id="contact" className="bg-paper-2/60">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 pb-[max(5rem,env(safe-area-inset-bottom))] sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's Build Something Great Together."
              intro="Have an opportunity, project idea, or collaboration in mind? Let's connect."
            />

            <Reveal delay={120}>
              <ul className="mt-9 space-y-3">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex min-h-14 items-center gap-4 rounded-2xl border border-line bg-white/70 px-5 py-3 transition hover:border-ink"
                  >
                    <MailIcon className="shrink-0 text-accent-dark" />
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-smoke uppercase">
                        Email
                      </span>
                      <span className="block truncate font-medium">{profile.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-14 items-center gap-4 rounded-2xl border border-line bg-white/70 px-5 py-3 transition hover:border-ink"
                  >
                    <LinkedinIcon className="shrink-0 text-accent-dark" />
                    <span>
                      <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-smoke uppercase">
                        LinkedIn
                      </span>
                      <span className="block font-medium">Connect with me</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-14 items-center gap-4 rounded-2xl border border-line bg-white/70 px-5 py-3 transition hover:border-ink"
                  >
                    <GithubIcon className="shrink-0 text-accent-dark" />
                    <span>
                      <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-smoke uppercase">
                        GitHub
                      </span>
                      <span className="block font-medium">github.com/shivprasadpatil1</span>
                    </span>
                  </a>
                </li>
                <li className="flex min-h-14 items-center gap-4 rounded-2xl border border-dashed border-line px-5 py-3">
                  <MapPinIcon className="shrink-0 text-accent-dark" />
                  <span>
                    <span className="block font-mono text-[0.65rem] tracking-[0.22em] text-smoke uppercase">
                      Location
                    </span>
                    <span className="block font-medium">{profile.location} · open to remote work</span>
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[2rem] border border-line bg-white/80 p-6 shadow-[0_24px_60px_rgba(22,19,14,0.07)] sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold">Send a message</h3>
              <p className="mt-2 text-sm leading-relaxed text-smoke">
                For a job opportunity or a freelance project — either is welcome. Your message
                goes straight to my inbox.
              </p>

              <div className="mt-7 space-y-5">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label htmlFor={`contact-${field.name}`} className="mb-1.5 block text-sm font-semibold">
                      {field.label}
                    </label>
                    <input
                      id={`contact-${field.name}`}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      value={values[field.name]}
                      onChange={update(field.name)}
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
                      className={inputClass(Boolean(errors[field.name]))}
                    />
                    {errors[field.name] ? (
                      <p id={`contact-${field.name}-error`} role="alert" className="mt-1.5 text-sm text-red-800">
                        {errors[field.name]}
                      </p>
                    ) : null}
                  </div>
                ))}

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about the role or the project…"
                    value={values.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-sm text-red-800">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
                <ArrowRightIcon width={17} height={17} />
              </button>

              {status === 'sent' ? (
                <p role="status" className="mt-5 flex items-start gap-2.5 rounded-xl bg-moss/10 px-4 py-3 text-sm leading-relaxed text-ink-2">
                  <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-moss" />
                  <span>Message sent — thank you. I will reply to your email soon.</span>
                </p>
              ) : null}

              {status === 'activation' ? (
                <p role="status" className="mt-5 rounded-xl bg-accent/10 px-4 py-3 text-sm leading-relaxed text-ink-2">
                  Almost there — this form needs one-time activation. Shivprasad, check your inbox
                  (and Spam/Promotions) for the FormSubmit “Activate Form” email, click it once,
                  then submit again. Visitors: please email me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline underline-offset-2">
                    {profile.email}
                  </a>
                  .
                </p>
              ) : null}

              {status === 'error' ? (
                <p role="alert" className="mt-5 rounded-xl bg-red-700/10 px-4 py-3 text-sm leading-relaxed text-ink-2">
                  Sorry, the message could not be sent. Please try again, or email me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline underline-offset-2">
                    {profile.email}
                  </a>
                  .
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
