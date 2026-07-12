import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Counts a stat up from 0 when it scrolls into view, preserving any
 * non-numeric prefix/suffix ("~175", "736ms", "10x"). The DOM renders the
 * final value by default, so reduced-motion / no-JS users always see the
 * real number.
 */
export default function CountUp({ value, className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    const m = String(value).match(/^([^\d]*)(\d+)(.*)$/)
    if (!el || !m) return
    const [, pre, numStr, suf] = m
    const target = parseInt(numStr, 10)

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = pre + Math.round(obj.v) + suf
          },
        })
      })
    }, el)
    return () => ctx.revert()
  }, [value])

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}
