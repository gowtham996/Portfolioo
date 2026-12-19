import { useEffect, useRef } from 'react'

/**
 * Site-wide ambient background, deliberately light:
 *
 *   1. A faint honeycomb grid in muted blue that drifts very slowly — a nod to
 *      the Blue Lock facility. Pure CSS, transform-only.
 *   2. A 2D-canvas field of small angular "shadow motes" rising through the
 *      page, with the occasional thin vertical streak — the Solo Leveling
 *      shadow-army feel, kept to a whisper. ~40 particles on desktop, ~18 on
 *      phones, a single rAF loop that pauses when the tab is hidden.
 *
 * Everything is fixed, behind the content, and disabled for
 * prefers-reduced-motion (the grid stays as a static texture).
 */

const INK = '42,44,54' // charcoal, cool cast
const BLUE = '43,76,214'

export default function AmbientBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let motes = []
    let streaks = []
    let raf = 0
    let last = performance.now()
    let sinceStreak = 0

    const spawnMote = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 12,
      s: 1.6 + Math.random() * 2.6, // size (px)
      v: 7 + Math.random() * 14, // rise speed (px/s)
      sway: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.4,
      blue: Math.random() < 0.22,
      peak: 0.22 + Math.random() * 0.2, // max alpha
    })

    const spawnStreak = () => ({
      x: Math.random() * w,
      y: h * (0.35 + Math.random() * 0.6),
      len: 60 + Math.random() * 120,
      v: 34 + Math.random() * 30,
      life: 0, // 0 → 1
      dur: 3.5 + Math.random() * 2.5,
      blue: Math.random() < 0.3,
    })

    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      const n = w < 768 ? 18 : 40
      motes = Array.from({ length: n }, () => spawnMote(true))
      streaks = []
    }

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)

      // motes — small rotated squares read as angular shards
      for (const m of motes) {
        m.y -= m.v * dt
        m.x += Math.sin(now * 0.0004 + m.sway) * 0.12
        m.rot += m.spin * dt
        // fade in near the bottom, out near the top
        const a = Math.min(1, (h - m.y) / 140, m.y / 160) * m.peak
        if (a > 0.005) {
          ctx.save()
          ctx.translate(m.x, m.y)
          ctx.rotate(m.rot)
          ctx.fillStyle = `rgba(${m.blue ? BLUE : INK},${a.toFixed(3)})`
          ctx.fillRect(-m.s / 2, -m.s / 2, m.s, m.s)
          ctx.restore()
        }
        if (m.y < -12) Object.assign(m, spawnMote(false))
      }

      // streaks — a thin line rising and dissolving
      sinceStreak += dt
      if (sinceStreak > 2.2 && streaks.length < 3) {
        streaks.push(spawnStreak())
        sinceStreak = 0
      }
      streaks = streaks.filter((s) => s.life < 1)
      for (const s of streaks) {
        s.life += dt / s.dur
        s.y -= s.v * dt
        const a = Math.sin(s.life * Math.PI) * 0.28
        const g = ctx.createLinearGradient(0, s.y, 0, s.y + s.len)
        const c = s.blue ? BLUE : INK
        g.addColorStop(0, `rgba(${c},0)`)
        g.addColorStop(0.5, `rgba(${c},${a.toFixed(3)})`)
        g.addColorStop(1, `rgba(${c},0)`)
        ctx.strokeStyle = g
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x, s.y + s.len)
        ctx.stroke()
      }

      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* honeycomb grid — oversized so the drift never exposes an edge */}
      <div className="hex-layer hex-drift absolute -inset-[15%] opacity-[0.055]" />
      {/* shadow motes + streaks */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
