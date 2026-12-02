import { useEffect, useRef, useState } from 'react'
import {
  contactContent,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData'
import ScrambleText from './ScrambleText'

// Contact section with direct links and a terminal-styled message form
export default function Contact() {
  const formRef = useRef(null)
  const statusTimerRef = useRef(null)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null)

  const firstNameLower = (personalInfo.name.trim().split(/\s+/)[0] || 'developer').toLowerCase()

  const socials = [
    { label: 'GitHub', href: socialLinks.github },
    { label: 'LinkedIn', href: socialLinks.linkedin },
    { label: 'Instagram', href: socialLinks.instagram },
  ].filter((item) => Boolean(item.href))

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current)
      }
    }
  }, [])

  const showStatus = (type, text) => {
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current)
    }
    setStatus({ type, text })
    statusTimerRef.current = window.setTimeout(() => {
      setStatus(null)
      statusTimerRef.current = null
    }, 4000)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!formRef.current || sending) return

    const isConfigured =
      Boolean(emailjsConfig.serviceId) &&
      Boolean(emailjsConfig.templateId) &&
      Boolean(emailjsConfig.publicKey) &&
      emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY'

    if (!isConfigured) {
      const formData = new FormData(formRef.current)
      const name = String(formData.get('user_name') || '')
      const email = String(formData.get('user_email') || '')
      const message = String(formData.get('message') || '')

      const subject = encodeURIComponent('Portfolio contact')
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
      window.open(
        `mailto:${personalInfo.email}?subject=${subject}&body=${body}`,
        '_blank',
        'noopener,noreferrer',
      )

      formRef.current.reset()
      showStatus('success', '✓ Message sent. Talk soon.')
      return
    }

    setSending(true)
    try {
      const emailjs = await import('@emailjs/browser')
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey,
      )
      formRef.current.reset()
      showStatus('success', '✓ Message sent. Talk soon.')
    } catch (error) {
      console.error(error)
      showStatus('error', '✕ Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="hud-grid w-full px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left column: Contact details and social links */}
        <div className="min-w-0">
          <ScrambleText
            text={contactContent.label}
            as="p"
            className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-signal"
          />

          <h2 className="text-[clamp(2.6rem,7vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em] text-bone">
            {contactContent.heading}
          </h2>

          <p className="mt-6 max-w-md text-lg text-bone/70">
            {contactContent.note}
          </p>

          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-8 inline-block break-all font-mono text-lg text-bone underline decoration-signal decoration-2 underline-offset-8 transition-colors hover:text-signal md:text-2xl"
          >
            {personalInfo.email}
          </a>

          {personalInfo.phone && (
            <p className="mt-4 font-mono text-sm text-dim">
              {personalInfo.phone}
            </p>
          )}

          {socials.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-6">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-bone/75 transition-colors hover:text-signal"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Terminal-styled contact form */}
        <div className="hud-frame border border-bone/10 bg-ink/70 p-6 backdrop-blur md:p-10">
          <p className="mb-8 font-mono text-xs text-dim">
            <span className="text-signal">$</span> new message --to {firstNameLower}
          </p>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-signal"
              >
                &gt; name
              </label>
              <input
                id="contact-name"
                name="user_name"
                type="text"
                required
                placeholder="Your full name"
                className="w-full rounded-none border-0 border-b border-bone/20 bg-transparent px-0 py-2.5 font-mono text-sm text-bone placeholder:text-dim/60 focus:border-signal focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-signal"
              >
                &gt; email
              </label>
              <input
                id="contact-email"
                name="user_email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-none border-0 border-b border-bone/20 bg-transparent px-0 py-2.5 font-mono text-sm text-bone placeholder:text-dim/60 focus:border-signal focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-signal"
              >
                &gt; message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about the role or project…"
                className="w-full resize-none rounded-none border-0 border-b border-bone/20 bg-transparent px-0 py-2.5 font-mono text-sm text-bone placeholder:text-dim/60 focus:border-signal focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-between bg-signal px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ink transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{sending ? 'Sending…' : 'Send message'}</span>
              <span aria-hidden="true">→</span>
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[1.25rem] font-mono text-xs ${
                status?.type === 'success'
                  ? 'text-emerald-400'
                  : status?.type === 'error'
                    ? 'text-red-400'
                    : 'text-transparent'
              }`}
            >
              {status ? status.text : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
