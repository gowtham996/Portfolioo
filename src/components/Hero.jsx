import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { profile, contact, legend } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { useMagnetic } from '../hooks/useMagnetic'
import {
  Birds,
  Mountains,
  Pines,
  Spires,
  ShadowForms,
  EnergyLines,
  Shard,
  CropMark,
  LegendGlyph,
} from './ink/Illustrations'

// Lazy so the three.js chunk never blocks the first paint of the type.
const HeroScene = lazy(() => import('../three/HeroScene'))

const accentHex = {
  red: '#D6482B',
  blue: '#2B4CD6',
  gold: '#E0A82E',
  green: '#2E8B57',
  violet: '#5C5B8A',
}

// Small static fragments scattered around the title — positions are in % of
// the hero so they scale with the viewport rather than pixel offsets.
const fragments = [
  { left: '14%', top: '30%', v: 0, size: 'h-3 w-3', tone: 'text-ink/30', rot: 'rotate-12' },
  { left: '22%', top: '62%', v: 2, size: 'h-2.5 w-2.5', tone: 'text-accent-violet/45', rot: '-rotate-6' },
  { left: '80%', top: '26%', v: 1, size: 'h-3.5 w-3.5', tone: 'text-ink/25', rot: '-rotate-12' },
  { left: '86%', top: '58%', v: 3, size: 'h-2.5 w-2.5', tone: 'text-accent-violet/40', rot: 'rotate-45' },
  { left: '30%', top: '18%', v: 3, size: 'h-2 w-2', tone: 'text-ink/35', rot: 'rotate-3' },
  { left: '70%', top: '70%', v: 0, size: 'h-2 w-2', tone: 'text-ink/30', rot: 'rotate-90' },
]

export default function Hero() {
  const scope = useRef(null)
  const magPrimary = useMagnetic(0.22)
  const magSecondary = useMagnetic(0.22)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Reduced motion: everything lands instantly. Inline opacity overrides
      // the Tailwind `opacity-0` initial-state classes.
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(['.hero-line', '[data-fade]'], { opacity: 1, yPercent: 0 })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(
          '[data-fade="quote"]',
          { y: -8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.1,
        )
          // title: each line rises out of its own clip — no overshoot
          .fromTo(
            '.hero-line',
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.12, ease: 'power4.out' },
            0.2,
          )
          .fromTo(
            '[data-fade="art"]',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 1.2 },
            0.35,
          )
          .fromTo(
            '[data-fade="tagline"] > *',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
            '-=0.7',
          )
          .fromTo(
            '[data-fade="cta"] > *',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
            '-=0.5',
          )
          .fromTo(
            '[data-fade="cue"], [data-fade="mark"], [data-fade="legend"]',
            { opacity: 0 },
            { opacity: 1, duration: 0.8, stagger: 0.06 },
            '-=0.4',
          )
      })

      // Very slow scroll parallax on the artwork, desktop only.
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-plx]').forEach((el) => {
          const speed = parseFloat(el.dataset.plx) || 0
          gsap.to(el, {
            y: () => speed * 60,
            ease: 'none',
            scrollTrigger: {
              trigger: scope.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          })
        })
        gsap.to('.hero-title', {
          yPercent: -10,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })
    }, scope)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-28 pt-28 text-center sm:px-8 md:pb-32 lg:px-24"
    >
      {/* ================= artwork: frames the title, never in front ======= */}
      <div
        data-fade="art"
        className="pointer-events-none absolute inset-0 z-0 opacity-0"
        aria-hidden="true"
      >
        {/* screentone panel behind the title */}
        <div className="tone-patch absolute left-1/2 top-1/2 h-[55vh] w-[92vw] max-w-6xl -translate-x-1/2 -translate-y-1/2" />

        {/* faint landscape line-art behind the lower half of the title */}
        <Mountains
          data-plx="-0.25"
          className="absolute inset-x-0 top-[50%] h-40 w-full text-ink/[0.1] will-change-transform sm:h-52 md:h-64"
        />

        {/* thin energy lines — cool steel, very faint */}
        <EnergyLines
          data-plx="-0.4"
          className="absolute inset-x-0 top-[22%] h-[60vh] w-full text-ink-steel/70 will-change-transform"
        />

        {/* angular shadow forms rising in both lower corners */}
        <ShadowForms
          id="sf-l"
          data-plx="0.5"
          className="absolute -left-4 bottom-0 hidden h-[52vh] w-auto text-ink-cool will-change-transform sm:block"
        />
        <ShadowForms
          id="sf-r"
          data-plx="0.5"
          className="absolute -right-4 bottom-0 hidden h-[52vh] w-auto -scale-x-100 text-ink-cool will-change-transform sm:block"
        />

        {/* ink scenery anchored to the corners */}
        <Pines
          data-plx="0.35"
          className="absolute -left-4 bottom-0 hidden h-44 w-60 text-ink/55 will-change-transform md:block lg:left-4 lg:h-56 lg:w-72"
        />
        <Spires
          data-plx="0.3"
          className="absolute -right-4 bottom-0 hidden h-48 w-64 text-ink/50 will-change-transform md:block lg:right-48 lg:h-64 lg:w-80"
        />

        {/* a couple of static birds, small */}
        <Birds className="absolute left-[9%] top-[19%] h-7 w-12 text-ink/60 md:h-9 md:w-16" />
        <Birds className="absolute right-[11%] top-[16%] h-6 w-10 -scale-x-100 text-ink/45 md:h-7 md:w-12" />

        {/* scattered fragments */}
        {fragments.map((f, i) => (
          <Shard
            key={i}
            variant={f.v}
            className={`absolute ${f.size} ${f.tone} ${f.rot} hidden sm:block`}
            style={{ left: f.left, top: f.top }}
          />
        ))}
      </div>

      {/* ================= 3D: ink shard clusters, behind the type ======== */}
      <Suspense fallback={null}>
        <HeroScene className="pointer-events-none absolute inset-0 z-[1]" />
      </Suspense>

      {/* ================= content ======================================== */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* epigraph */}
        <p
          data-fade="quote"
          className="mb-6 flex items-center justify-center gap-3 font-jp text-sm tracking-[0.16em] text-ink/65 opacity-0 sm:mb-9 sm:text-base md:text-lg"
        >
          <span aria-hidden="true" className="font-display text-2xl leading-none text-ink/30 sm:text-3xl">
            “
          </span>
          <span lang="ja">{profile.quote.jp}</span>
          <span aria-hidden="true" className="font-display text-2xl leading-none text-ink/30 sm:text-3xl">
            ”
          </span>
          <span className="sr-only">{profile.quote.en}</span>
        </p>

        {/* title — solid ink, condensed, two stacked lines */}
        <h1 className="hero-title mx-auto w-fit select-none will-change-transform">
          <span className="sr-only">
            {profile.name} — {profile.role}
          </span>
          <span
            aria-hidden="true"
            className="block font-display uppercase tracking-tightest text-ink"
          >
            {profile.nameParts.map((part) => (
              <span key={part} className="block overflow-hidden pb-[0.04em] pt-[0.02em]">
                <span className="hero-line block text-[clamp(3.4rem,15.5vw,14rem)] leading-[0.84] opacity-0 will-change-transform">
                  {part}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {/* intro + CTAs, clearly beneath the visual area */}
        <div data-fade="tagline" className="mx-auto mt-9 max-w-2xl sm:mt-12">
          <p className="font-sans text-base font-medium leading-snug text-ink/75 opacity-0 sm:text-lg md:text-xl">
            {profile.heroLines.join(' ')}
          </p>
          <p className="mt-1 font-sans text-lg font-bold leading-snug text-ink opacity-0 sm:text-xl md:text-2xl">
            {profile.heroEmphasis}
          </p>
        </div>

        <div data-fade="cta" className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
          <button
            ref={magSecondary}
            onClick={() => scrollToId('projects')}
            className="group inline-flex items-center gap-3 rounded-md border-2 border-ink bg-paper px-7 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper will-change-transform"
          >
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-90">
              ✦
            </span>
            View My Work
          </button>
          <button
            ref={magPrimary}
            onClick={() => scrollToId('contact')}
            className="group inline-flex items-center gap-3 rounded-md border-2 border-ink bg-ink px-7 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-paper transition-colors duration-200 hover:bg-ink-cool will-change-transform"
          >
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-90">
              ✦
            </span>
            Let’s Connect
          </button>
          <a
            href={contact.resumeUrl}
            download
            className="link-draw font-mono text-xs uppercase tracking-widest text-ink/55 hover:text-ink"
          >
            Resume ↓
          </a>
        </div>

        {/* compact legend for screens where the side indicators are hidden */}
        <ul
          data-fade="legend"
          className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 opacity-0 xl:hidden"
        >
          {legend.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToId(item.id)}
                className="flex items-center gap-2 font-sans text-[9px] font-bold uppercase tracking-[0.16em] text-ink/60 transition-colors hover:text-ink"
              >
                <LegendGlyph shape={item.shape} color={accentHex[item.accent]} className="h-3 w-3" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* corner crop mark */}
      <CropMark className="pointer-events-none absolute left-4 top-24 z-10 h-6 w-6 text-ink/35 lg:left-24" />

      {/* scroll indicator */}
      <button
        data-fade="cue"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 opacity-0"
      >
        <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-ink/65">
          Scroll Down
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 animate-scroll-cue text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5 9 7 7 7-7" />
        </svg>
      </button>

      {/* bottom-right wordmark + coordinates */}
      <div
        data-fade="mark"
        className="pointer-events-none absolute bottom-6 right-6 z-10 hidden flex-col items-end opacity-0 lg:flex lg:right-10"
        aria-hidden="true"
      >
        <div className="relative leading-none">
          <span className="font-display text-3xl uppercase tracking-tight text-ink lg:text-4xl">
            AI<span className="mx-1 text-accent-red">✕</span>ENGINEER
          </span>
          <span className="absolute inset-x-0 top-full flex justify-center font-jp text-[9px] tracking-[0.3em] text-ink/55">
            エンジニア
          </span>
          <span
            className="absolute inset-x-0 top-full mt-3 block -scale-y-100 font-display text-3xl uppercase tracking-tight text-ink/30 lg:text-4xl"
            style={{
              maskImage: 'linear-gradient(to top, rgba(0,0,0,.9), transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,.9), transparent 85%)',
            }}
          >
            AI<span className="mx-1">✕</span>ENGINEER
          </span>
        </div>
        <p className="mt-14 font-mono text-[10px] tracking-[0.2em] text-ink/65">
          ✕ {profile.coords.lng} &nbsp; {profile.coords.lat}
        </p>
      </div>
    </section>
  )
}
