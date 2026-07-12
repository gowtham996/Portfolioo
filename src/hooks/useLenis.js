import { useEffect } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from '../lib/gsap'

/**
 * Buttery smooth scrolling via Lenis.
 * Automatically no-ops for users who prefer reduced motion, and exposes
 * a global `window.__lenis` so anchor buttons can request a smooth scroll.
 */
export function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    window.__lenis = lenis

    // Keep GSAP's ScrollTrigger in sync with the smoothed scroll position
    // so pinned/scrubbed animations don't jitter against Lenis.
    lenis.on('scroll', ScrollTrigger.update)

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])
}

/** Smoothly scroll to an element id, honoring Lenis when available. */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: 0, duration: 1.2 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
