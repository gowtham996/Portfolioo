import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../lib/gsap'
import { useTilt } from '../hooks/useTilt'
import SectionLabel from './SectionLabel'
import { projects, contact } from '../data/content'
import { Lightning } from './ink/Illustrations'

function ProjectCard({ p }) {
  const tilt = useTilt({ max: 6, lift: 24 })
  return (
    <motion.article
      initial={{ opacity: 0, y: 48, scale: 0.94, rotate: 1.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="lg:w-[58vw] lg:max-w-3xl lg:shrink-0"
    >
      {/* 3D tilt lives here (gsap) — framer owns the outer transform */}
      <div
        ref={tilt}
        className="group h-full border-2 border-ink bg-paper transition-shadow duration-300 ease-out will-change-transform hover:shadow-[10px_10px_0_0_#0E0D0B]"
      >
        {/* header row */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-ink px-5 py-4 sm:px-7">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-3xl leading-none text-ink/25 sm:text-4xl">
              {p.index}
            </span>
            <div>
              <h3 className="font-display text-2xl uppercase leading-none tracking-tight text-ink sm:text-3xl md:text-4xl">
                {p.title}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-widest text-ink/55">
                {p.subtitle}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono text-xs font-bold text-ink/50">
            {p.year}
          </span>
        </div>

        {/* body */}
        <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-7 md:grid-cols-12">
          <div className="md:col-span-8">
            <ul className="space-y-3">
              {p.highlights.map((h, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 font-sans text-sm leading-relaxed text-ink/80 md:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-red"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* side: tags + stack + link */}
          <div className="md:col-span-4 md:border-l md:border-ink/15 md:pl-6">
            <div className="mb-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-ink/45">
              Stack
            </p>
            <ul className="space-y-1">
              {p.stack.map((s) => (
                <li key={s} className="font-mono text-xs text-ink/75">
                  <span className="text-ink/35">/</span> {s}
                </li>
              ))}
            </ul>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="link-draw mt-5 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink"
            >
              View Code
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const scope = useRef(null)
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0) // shelf counter (desktop)

  // Horizontal gallery: pin the section and scrub the card track sideways.
  // Desktop only — mobile/tablet keep the vertical stack; reduced motion
  // never pins.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const track = trackRef.current
          const dist = () => track.scrollWidth - window.innerWidth + 160
          gsap.to(track, {
            x: () => -dist(),
            ease: 'none',
            scrollTrigger: {
              trigger: scope.current,
              start: 'top top',
              end: () => '+=' + dist(),
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  projects.length - 1,
                  Math.round(self.progress * (projects.length - 1)),
                )
                setCurrent((c) => (c === idx ? c : idx))
              },
            },
          })
        },
      )
    }, scope)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      id="projects"
      className="relative px-5 py-24 sm:px-8 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0 lg:pl-24 lg:pr-0"
    >
      <div className="mx-auto w-full max-w-6xl lg:mx-0 lg:max-w-none">
        <div className="lg:max-w-6xl">
          <SectionLabel num="02" label="Works" jp="作品" accent="red" />

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Lightning className="h-8 w-5 text-ink" />
              <p className="font-mono text-xs uppercase tracking-widest text-ink/55">
                Four shipped systems — retrieval, agents, and scale
                <span className="ml-4 hidden text-ink/35 lg:inline">
                  — scroll to drag the shelf →
                </span>
              </p>
            </div>
            {/* shelf counter — tracks the pinned horizontal scroll */}
            <p
              className="hidden items-baseline gap-1 font-display text-2xl leading-none text-ink lg:flex lg:pr-24"
              aria-live="polite"
            >
              {String(current + 1).padStart(2, '0')}
              <span className="font-mono text-xs text-ink/40">/ {String(projects.length).padStart(2, '0')}</span>
            </p>
          </div>
        </div>

        {/* card track: vertical stack on mobile, horizontal shelf on lg */}
        <div
          ref={trackRef}
          className="space-y-8 will-change-transform lg:flex lg:w-max lg:items-stretch lg:gap-10 lg:space-y-0 lg:pr-[12vw]"
        >
          {projects.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
