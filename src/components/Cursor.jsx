import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Custom ink cursor: a small solid square (fast) trailed by a square outline
 * (lagged). Over interactive elements the outline rotates 45°, scales up and
 * tints — a "stamp" morph that fits the manga/brutalist voice.
 * Mouse-only (pointer: fine), disabled for prefers-reduced-motion.
 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const dot = dotRef.current
    const ring = ringRef.current
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, force3D: true })

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.38, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.38, ease: 'power3.out' })

    let seen = false
    const move = (e) => {
      if (!seen) {
        // jump straight to the pointer on first move — no fly-in from 0,0
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY, opacity: 1 })
        seen = true
        return
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }

    const INTERACTIVE = 'a, button, [data-cursor]'
    const over = (e) => {
      if (!e.target.closest?.(INTERACTIVE)) return
      gsap.to(ring, {
        scale: 1.7,
        rotation: 45,
        backgroundColor: 'rgba(14,13,11,0.08)',
        duration: 0.28,
        ease: 'back.out(2)',
      })
      gsap.to(dot, { scale: 0.4, duration: 0.28 })
    }
    const out = (e) => {
      if (!e.target.closest?.(INTERACTIVE)) return
      gsap.to(ring, {
        scale: 1,
        rotation: 0,
        backgroundColor: 'rgba(14,13,11,0)',
        duration: 0.28,
        ease: 'power3.out',
      })
      gsap.to(dot, { scale: 1, duration: 0.28 })
    }
    const down = () => gsap.to(ring, { scale: 0.85, duration: 0.15 })
    const up = () => gsap.to(ring, { scale: 1, duration: 0.25, ease: 'back.out(2)' })

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    document.addEventListener('mousedown', down)
    document.addEventListener('mouseup', up)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      document.removeEventListener('mousedown', down)
      document.removeEventListener('mouseup', up)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div
        ref={ringRef}
        className="cursor-el pointer-events-none fixed left-0 top-0 z-[90] hidden h-8 w-8 border border-ink/70 opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="cursor-el pointer-events-none fixed left-0 top-0 z-[90] hidden h-2 w-2 bg-ink opacity-0 will-change-transform"
      />
    </div>
  )
}
