import { useRef } from 'react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionLabel from './SectionLabel'
import CountUp from './CountUp'
import { useParallax } from '../hooks/useParallax'
import { profile, education, contact } from '../data/content'
import { Chain, CropMark } from './ink/Illustrations'
import portrait from '../assets/portrait.jpg'

export default function About() {
  const scope = useRef(null)
  useParallax(scope)

  return (
    <section ref={scope} id="about" className="relative px-5 py-24 sm:px-8 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel num="01" label="Profile" jp="profile" accent="blue" />

        <div className="grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-12">
          {/* editorial lead — big pull quote */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-3xl uppercase leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
                {profile.aboutLead}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-ink/75 md:text-lg">
                {profile.summary}
              </p>
            </Reveal>

            {/* education block */}
            <Reveal delay={0.15}>
              <div className="mt-10 border-l-2 border-ink pl-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
                  Education
                </p>
                <p className="mt-2 font-sans text-lg font-bold text-ink">
                  {education.degree}
                </p>
                <p className="font-sans text-ink/70">{education.school}</p>
                <p className="mt-1 font-mono text-xs text-ink/50">
                  {education.location} · {education.period}
                </p>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-ink/50">
                  Certifications
                </p>
                <ul className="mt-2 space-y-1.5">
                  {education.certifications.map((c) => (
                    <li key={c.name} className="font-sans text-sm text-ink/80">
                      <span className="font-bold text-ink">{c.name}</span>
                      <span className="text-ink/50">
                        {' '}
                        — {c.issuer} · {c.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* right column — portrait plate + stat cards + ink motif */}
          <div className="lg:col-span-5">
            {/* editorial portrait "print plate" */}
            <Reveal>
              <figure className="relative">
                <CropMark className="pointer-events-none absolute -left-3 -top-3 z-10 h-5 w-5 text-ink/50" />
                <CropMark className="pointer-events-none absolute -bottom-3 -right-3 z-10 h-5 w-5 rotate-180 text-ink/50" />
                <div className="relative aspect-[4/5] overflow-hidden border-2 border-ink bg-paper-deep">
                  <img
                    src={portrait}
                    alt={`Portrait of ${profile.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.05]"
                  />
                  {/* caption strip — editorial plate label */}
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-paper/90">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-accent-red" />
                      Fig. 01
                    </span>
                    <span className="text-paper/60">{profile.name}</span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            <div className="relative mt-6">
              <Chain
                data-plx="-0.45"
                className="pointer-events-none absolute -right-2 -top-10 hidden h-40 w-14 text-ink/15 will-change-transform lg:block"
              />
              {/* "status window" — a quiet nod to the System panels: ink
                  frame, bracketed header, four stats, one daily quest. */}
              <div className="border-2 border-ink bg-ink text-paper shadow-[6px_6px_0_0_rgba(14,13,11,0.18)]">
                <div className="flex items-center justify-between border-b border-paper/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/70">
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 animate-pulse bg-accent-violet" />
                    [ System ] Status window
                  </span>
                  <span className="hidden sm:inline">Player · {profile.role}</span>
                </div>
                <RevealGroup className="grid grid-cols-2 gap-px bg-paper/15">
                  {profile.stats.map((s) => (
                    <RevealItem
                      key={s.label}
                      className="flex flex-col justify-between bg-ink p-5 sm:p-6"
                    >
                      <CountUp
                        value={s.value}
                        className="font-display text-4xl leading-none text-paper sm:text-5xl"
                      />
                      <span className="mt-4 font-mono text-[10px] uppercase leading-tight tracking-wider text-paper/60">
                        {s.label}
                      </span>
                    </RevealItem>
                  ))}
                </RevealGroup>
                <div className="flex items-center justify-between border-t border-paper/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
                  <span>Daily quest</span>
                  <span className="text-paper/85">Ship something · done</span>
                </div>
              </div>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-6 flex items-center justify-between border-2 border-ink px-5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink/60">
                  Based in
                </span>
                <span className="font-sans font-bold text-ink">
                  {contact.location}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
