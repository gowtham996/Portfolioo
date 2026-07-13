import { useRef } from 'react'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import EnquiryForm from './EnquiryForm'
import { useParallax } from '../hooks/useParallax'
import { contact, profile } from '../data/content'
import { InkSplatter } from './ink/Illustrations'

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
  useParallax(scope)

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
      <div className="mx-auto max-w-6xl">
        <SectionLabel num="05" label="Contact" jp="連絡" accent="red" />

        <Reveal>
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

        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="border-t-2 border-ink">
            {links.map((item) => (
              <BigLink key={item.id} item={item} />
            ))}
          </div>

          <Reveal
            delay={0.1}
            className="border-t-2 border-ink pt-8 lg:border-l-2 lg:border-t-0 lg:pl-16 lg:pt-0"
          >
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-ink/50">
              Or send a message directly
            </p>
            <EnquiryForm />
          </Reveal>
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
