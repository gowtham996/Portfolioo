import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { profile, contact } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { useMagnetic } from '../hooks/useMagnetic'
import {
  Birds,
  Mountains,
  SunBurst,
  InkSplatter,
  RippleRings,
  CropMark,
} from './ink/Illustrations'

// Lazy so the ~270KB (gzip) three.js chunk is fetched ONLY on desktop, on
// demand — never downloaded on mobile / reduced-motion, where it isn't shown.
const InkObject = lazy(() => import('../three/InkObject'))

export default function Hero() {
  const scope = useRef(null)
  const magPrimary = useMagnetic(0.3)
  const magSecondary = useMagnetic(0.3)
  const magResume = useMagnetic(0.3)

  // Only mount the 3D accent (and thus fetch its chunk) on wider screens with
  // motion allowed. Mobile / reduced-motion get the static ink rings instead.
  const [can3d, setCan3d] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setCan3d(mq.matches && !reduced.matches)
    update()
    mq.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => {
      mq.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  // ---- GSAP: intro timeline + scroll parallax -----------------------------
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Reduced motion: everything lands instantly, no scrubs. Inline opacity
      // overrides the Tailwind `opacity-0` initial-state classes.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.hero-letter', '[data-fade]'], { opacity: 1 })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // -- INTRO: heavy, snappy letter stagger with overshoot --------------
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(
          '.hero-letter',
          { yPercent: 115, rotation: 7, opacity: 0 },
          {
            yPercent: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'back.out(1.8)', // the overshoot — letters slam past and snap back
            stagger: { each: 0.032, from: 'start' },
          },
          0.15,
        )
          .fromTo(
            '[data-fade="meta"]',
            { y: -14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0.1,
          )
          .fromTo(
            '[data-fade="tagline"]',
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            '-=0.45',
          )
          .fromTo(
            '[data-fade="cta"] > *',
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'back.out(1.4)' },
            '-=0.4',
          )
          .fromTo(
            '[data-fade="cue"]',
            { opacity: 0 },
            { opacity: 1, duration: 0.6 },
            '-=0.2',
          )
      })

      // -- PARALLAX: desktop only, transform-only, scrubbed -------------------
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.utils.toArray('[data-plx]').forEach((el) => {
            const speed = parseFloat(el.dataset.plx) || 0
            gsap.to(el, {
              y: () => speed * 120, // px of drift as the hero scrolls away
              ease: 'none',
              scrollTrigger: {
                trigger: scope.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            })
          })
        },
      )
    }, scope)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-24 sm:px-8 lg:px-24"
    >
      {/* ---- decorative ink layer — each drifts at its own parallax speed --- */}
      <SunBurst
        data-plx="-0.5"
        className="pointer-events-none absolute -right-10 top-16 h-40 w-40 text-ink/20 will-change-transform sm:h-56 sm:w-56 lg:right-28"
        rays={28}
      />
      <Birds
        data-plx="-1.1"
        className="pointer-events-none absolute left-6 top-24 h-16 w-28 text-ink/70 will-change-transform sm:left-16 sm:top-28 md:h-20 md:w-36"
      />
      <InkSplatter
        data-plx="-0.35"
        className="pointer-events-none absolute -left-8 bottom-24 h-32 w-32 text-ink/10 will-change-transform md:h-44 md:w-44"
      />
      <Mountains
        data-plx="0.45"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-full text-ink/60 will-change-transform sm:h-36 md:h-44"
      />

      {/* the ONE 3D accent — behind the name, right side. */}
      <div
        data-plx="-0.7"
        className="pointer-events-none absolute right-[-6%] top-[54%] z-0 hidden -translate-y-1/2 will-change-transform md:block lg:right-[-2%]"
      >
        {can3d && (
          <Suspense fallback={null}>
            <InkObject className="h-[30vw] max-h-[440px] w-[30vw] max-w-[440px] animate-ink-drift" />
          </Suspense>
        )}
      </div>
      <RippleRings className="pointer-events-none absolute right-2 top-44 z-0 h-32 w-32 text-ink/15 md:hidden" />

      {/* corner crop marks */}
      <CropMark className="pointer-events-none absolute left-3 top-20 h-6 w-6 text-ink/40 lg:left-20" />
      <CropMark className="pointer-events-none absolute right-3 bottom-8 h-6 w-6 rotate-180 text-ink/40 lg:right-24" />

      {/* ---- content ----------------------------------------------------- */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* meta bar */}
        <div
          data-fade="meta"
          className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.25em] text-ink/70 opacity-0 sm:mb-12 sm:text-xs"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 bg-accent-red" />
            {profile.role}
          </span>
          <span className="hidden sm:inline">/</span>
          <span>{profile.location}</span>
          <span className="hidden sm:inline">/</span>
          <span className="font-jp not-italic tracking-normal">人工知能技師</span>
        </div>

        {/* giant stacked name — split per letter for the stagger */}
        <h1 className="select-none">
          <span className="sr-only">
            {profile.name} — {profile.role}
          </span>
          <span
            aria-hidden="true"
            className="display-rough block font-display uppercase tracking-tightest text-ink"
          >
            {profile.nameParts.map((part) => (
              <span
                key={part}
                className="block text-[clamp(3.4rem,17vw,15rem)] leading-[0.82]"
              >
                {part.split('').map((ch, i) => (
                  <span
                    key={i}
                    className="hero-letter inline-block opacity-0 will-change-transform"
                  >
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        {/* tagline */}
        <p
          data-fade="tagline"
          className="mt-6 max-w-xl font-sans text-lg font-medium leading-snug text-ink/80 opacity-0 sm:text-xl md:text-2xl"
        >
          {profile.tagline} — RAG pipelines, multi-agent workflows, and vector
          search at scale.
        </p>

        {/* CTAs */}
        <div data-fade="cta" className="mt-9 flex flex-wrap items-center gap-4">
          <button
            ref={magPrimary}
            onClick={() => scrollToId('projects')}
            className="group inline-flex items-center gap-3 bg-ink px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-paper will-change-transform"
          >
            View My Work
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>
          <button
            ref={magSecondary}
            onClick={() => scrollToId('contact')}
            className="inline-flex items-center gap-3 border-2 border-ink px-7 py-3 font-mono text-xs font-bold uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-ink hover:text-paper will-change-transform"
          >
            Let’s Connect
          </button>
          <a
            ref={magResume}
            href={contact.resumeUrl}
            download
            className="group inline-flex items-center gap-3 border-2 border-ink px-7 py-3 font-mono text-xs font-bold uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-ink hover:text-paper will-change-transform"
          >
            Resume
            <span className="transition-transform duration-200 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer noopener"
            className="link-draw hidden font-mono text-xs uppercase tracking-widest text-ink/50 hover:text-ink sm:inline"
          >
            {contact.githubHandle}
          </a>
        </div>
      </div>

      {/* scroll indicator */}
      <button
        data-fade="cue"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 opacity-0"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/60">
          Scroll
        </span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-ink/40 pt-1.5">
          <span className="h-1.5 w-1 animate-scroll-cue rounded-full bg-ink" />
        </span>
      </button>
    </section>
  )
}
