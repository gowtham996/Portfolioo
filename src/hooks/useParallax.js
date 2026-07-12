import { useLayoutEffect } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Applies scrubbed parallax drift to every `[data-plx]` element inside the
 * given scope. `data-plx` is a speed multiplier: negative drifts up as you
 * scroll, positive drifts down. Transform-only; desktop + motion-ok only.
 */
export function useParallax(scopeRef) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add(
        '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.utils.toArray('[data-plx]').forEach((el) => {
            const speed = parseFloat(el.dataset.plx) || 0
            gsap.to(el, {
              y: () => speed * 120,
              ease: 'none',
              scrollTrigger: {
                trigger: scopeRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            })
          })
        },
      )
    }, scopeRef)
    return () => ctx.revert()
  }, [scopeRef])
}
