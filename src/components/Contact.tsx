import { useState, type ChangeEvent, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { Icon } from '../lib/icons'
import { EMAIL, SOCIALS } from '../data/content'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const update =
    (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          to_name: 'Eduan',
          message: form.message,
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('EmailJS send failed:', err)
      setStatus('error')
    }
  }

  const field =
    'rounded-lg bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-shadow focus:ring-1 focus:ring-white/30'

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-12 sm:py-32">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeading index="04" eyebrow="contact" title="Let's build something intelligent." />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              Open to AI engineering roles and collaborations. The fastest way to reach me is the
              form, or any of these.
            </p>
            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${EMAIL}`}
                className="flex w-fit items-center gap-3 text-sm text-white/75 transition-colors hover:text-white"
              >
                <Mail size={15} className="text-signal/80" /> {EMAIL}
              </a>
              <div className="flex flex-wrap gap-2 pt-1">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/70 transition-colors hover:text-white"
                  >
                    <Icon name={s.icon} size={13} /> {s.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="liquid-glass flex flex-col gap-4 rounded-2xl p-6">
            <input
              required
              value={form.name}
              onChange={update('name')}
              placeholder="Name"
              aria-label="Your name"
              className={field}
            />
            <input
              required
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="Email"
              aria-label="Your email"
              className={field}
            />
            <textarea
              required
              value={form.message}
              onChange={update('message')}
              placeholder="Message"
              aria-label="Your message"
              rows={4}
              className={`${field} resize-none`}
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={15} /> {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'sent' && (
              <p className="font-mono-g text-xs text-emerald-400">
                Message sent. I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="font-mono-g text-xs text-signal">
                Something went wrong. Please retry or email me directly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
