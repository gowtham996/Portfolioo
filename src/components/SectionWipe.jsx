import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Ink-band transition between sections: a solid ink bar (with a faint paper
 * halftone inside) wipes in from the left via clip-path as it enters the
 * viewport, while a giant repeated display word drifts horizontally on scrub.
 * Pure decoration — aria-hidden, transform/clip-path only.
 */
export default function SectionWipe({ label = 'NEXT', jp = '次へ', motto }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.wipe-band',
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 92%',
              end: 'top 45%',
              scrub: 0.4,
            },
          },
        )
        gsap.fromTo(
          '.wipe-text',
          { xPercent: 4 },
          {
            xPercent: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const strip = Array.from({ length: 8 })

  return (
    <div ref={ref} aria-hidden="true" className="relative overflow-hidden py-4">
      <div className="wipe-band relative bg-ink py-2.5">
        {/* faint paper halftone inside the ink band */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(rgba(245,242,236,0.22) 1px, transparent 1.4px)',
            backgroundSize: '6px 6px',
          }}
        />
        <div className="wipe-text relative flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
          {strip.map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="font-display text-xl uppercase tracking-wide text-paper">
                {label}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-accent-red" />
              <span className="font-jp text-lg font-bold text-paper/80">{jp}</span>
              <span className="h-1.5 w-1.5 bg-paper/50" />
              {motto && (
                <>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-paper/55">
                    {motto}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-accent-violet" />
                </>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
