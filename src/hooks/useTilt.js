import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

/**
 * 3D card tilt: the element rotates toward the pointer in perspective and
 * springs flat on leave. The caller's parent should set `perspective`
 * (see the `.tilt-stage` utility). Mouse-only, motion-ok only.
 *
 * `max` is the rotation limit in degrees; `lift` is the translateZ on hover.
 */
export function useTilt({ max = 7, lift = 18, scale = 1.015 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    gsap.set(el, { transformPerspective: 1200, transformStyle: 'preserve-3d' })
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' })

    const enter = () => gsap.to(el, { z: lift, scale, duration: 0.4, ease: 'power3.out' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      ry(px * max * 2)
      rx(-py * max * 2)
    }
    const leave = () => {
      gsap.to(el, {
        rotationX: 0,
        rotationY: 0,
        z: 0,
        scale: 1,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
      })
    }

    el.addEventListener('mouseenter', enter)
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [max, lift, scale])

  return ref
}
