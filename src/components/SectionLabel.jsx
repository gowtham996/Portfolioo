import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

const accentBg = {
  red: 'bg-accent-red',
  blue: 'bg-accent-blue',
  gold: 'bg-accent-gold',
  green: 'bg-accent-green',
}

/**
 * Numbered editorial section header, e.g.  ■ 02 / WORKS  作品
 * On scroll-in: the rule draws across, the accent glyph stamps in with a
 * snap, the title reveals through a left→right clip-path wipe, and the
 * JP accent slides in last.
 */
export default function SectionLabel({ num, label, jp, accent = 'red' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // hide before paint, reveal on scroll — reduced-motion never hides
        gsap.set('.sl-line', { scaleX: 0, transformOrigin: 'left center' })
        gsap.set('.sl-glyph', { scale: 0, rotation: 90 })
        gsap.set('.sl-title', { clipPath: 'inset(0 100% 0 0)' })
        gsap.set('.sl-num', { opacity: 0, y: 8 })
        gsap.set('.sl-jp', { opacity: 0, x: 14 })

        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
            defaults: { ease: 'power4.out' },
          })
          .to('.sl-line', { scaleX: 1, duration: 0.8 }, 0)
          .to('.sl-glyph', { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.6)' }, 0.1)
          .to('.sl-title', { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power4.inOut' }, 0.12)
          .to('.sl-num', { opacity: 1, y: 0, duration: 0.4 }, 0.35)
          .to('.sl-jp', { opacity: 1, x: 0, duration: 0.5 }, 0.4)
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="mb-10 md:mb-14">
      <div className="flex items-end justify-between gap-4 pb-3">
        <div className="flex items-center gap-3">
          <span className={`sl-glyph h-3 w-3 ${accentBg[accent]}`} aria-hidden="true" />
          <span className="sl-num font-mono text-xs font-bold tracking-widest text-ink/60">
            {num}
          </span>
          <h2 className="sl-title font-display text-2xl uppercase tracking-tight sm:text-3xl md:text-4xl">
            {label}
          </h2>
        </div>
        <span className="sl-jp font-jp text-base text-ink/50 sm:text-lg" aria-hidden="true">
          {jp}
        </span>
      </div>
      <div className="sl-line h-0.5 w-full bg-ink" aria-hidden="true" />
    </div>
  )
}
