import { lazy, Suspense, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import { useParallax } from '../hooks/useParallax'
import { contact, profile } from '../data/content'
import { InkSplatter } from './ink/Illustrations'

const InkSigil = lazy(() => import('../three/InkSigil'))

const links = [
  { id: 'email', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { id: 'github', label: 'GitHub', value: contact.githubHandle, href: contact.github, external: true },
  { id: 'linkedin', label: 'LinkedIn', value: contact.linkedinHandle, href: contact.linkedin, external: true },
  { id: 'resume', label: 'Resume', value: 'Download PDF', href: contact.resumeUrl, download: true },
]

function BigLink({ item }) {
  return (
    <motion.a
      href={item.href}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noreferrer noopener' : undefined}
      download={item.download || undefined}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group flex items-center justify-between gap-3 border-b-2 border-ink px-2 py-5 transition-colors hover:bg-ink hover:px-4 sm:py-6"
    >
      <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50 transition-colors group-hover:text-paper/60 sm:text-xs">
          {item.label}
        </span>
        <span className="break-all font-display uppercase leading-none tracking-tight text-ink transition-colors group-hover:text-paper text-[clamp(1.35rem,6.4vw,3rem)]">
          {item.value}
        </span>
      </span>
      <span className="shrink-0 font-display text-2xl text-ink transition-all duration-200 group-hover:translate-x-2 group-hover:text-paper sm:text-4xl">
        {item.download ? '↓' : '↗'}
      </span>
    </motion.a>
  )
}

export default function Contact() {
  const scope = useRef(null)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  useParallax(scope)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    setStatus({ type: 'sending', message: 'Sending your message...' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!response.ok) throw new Error('Delivery failed')
      form.reset()
      setStatus({ type: 'success', message: 'Message sent. I will get back to you soon.' })
    } catch {
      setStatus({ type: 'error', message: 'Message could not be sent. Please use the email link below.' })
    }
  }

  return (
    <section
      ref={scope}
      id="contact"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-24"
    >
      <InkSplatter
        data-plx="-0.6"
        className="pointer-events-none absolute -right-10 top-10 h-56 w-56 text-ink/[0.07] will-change-transform"
      />
      {/* 3D sigil — top-right, behind the headline */}
      <div
        data-plx="-0.3"
        className="pointer-events-none absolute right-0 top-8 z-0 hidden h-[26rem] w-[26rem] will-change-transform md:block lg:right-10"
      >
        <Suspense fallback={null}>
          <InkSigil className="h-full w-full" />
        </Suspense>
      </div>
      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionLabel num="05" label="Contact" jp="連絡" accent="red" />

        <Reveal>
          <p className="mb-5 inline-flex items-center gap-3 border border-ink/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">
            <span className="inline-block h-1.5 w-1.5 animate-pulse bg-accent-violet" />
            [ System ] A new quest is available.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="max-w-2xl font-display text-4xl uppercase leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Let’s build something that ships.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl font-sans text-base text-ink/70 md:text-lg">
            Open to AI engineering roles and collaborations. The fastest way to
            reach me is email — I read everything.
          </p>
        </Reveal>

        <form onSubmit={handleSubmit} className="mt-12 max-w-2xl border-2 border-ink bg-paper p-5 sm:p-8">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.22em] text-ink/70">Send a message</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest">
              Name
              <input name="name" type="text" autoComplete="name" required maxLength={100} className="min-w-0 border border-ink bg-transparent px-3 py-3 font-sans text-base normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-ink" />
            </label>
            <label className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest">
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={254} className="min-w-0 border border-ink bg-transparent px-3 py-3 font-sans text-base normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-ink" />
            </label>
          </div>
          <label className="mt-5 flex flex-col gap-2 font-mono text-xs uppercase tracking-widest">
            Message
            <textarea name="message" required minLength={10} maxLength={5000} rows={5} className="min-w-0 resize-y border border-ink bg-transparent px-3 py-3 font-sans text-base normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-ink" />
          </label>
          <label className="sr-only" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status.type === 'sending'} className="border-2 border-ink bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-paper transition-colors hover:bg-transparent hover:text-ink disabled:cursor-wait disabled:opacity-60">
              {status.type === 'sending' ? 'Sending...' : 'Send message ↗'}
            </button>
            <p role="status" aria-live="polite" className={`font-sans text-sm ${status.type === 'error' ? 'text-accent-red' : 'text-ink/70'}`}>
              {status.message}
            </p>
          </div>
        </form>

        <div className="mt-12 border-t-2 border-ink">
          {links.map((item) => (
            <BigLink key={item.id} item={item} />
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-ink/55">
            <span>{profile.location}</span>
            <span className="hidden sm:inline">/</span>
            <a href={`tel:${contact.phone}`} className="hover:text-ink">
              {contact.phone}
            </a>
            <span className="hidden sm:inline">/</span>
            <span className="font-jp tracking-normal">連絡を取る</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
