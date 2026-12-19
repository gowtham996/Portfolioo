import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, sections } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { useMagnetic } from '../hooks/useMagnetic'
import portrait from '../assets/portrait.jpg'

/**
 * Fixed top bar: avatar + name/role on the left, section links centred,
 * "Let's connect" pill on the right. Gains a paper backdrop once scrolled.
 * Below lg the links collapse into a full-screen ink menu.
 */
export default function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const magCta = useMagnetic(0.25)

  const progressRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // reading-progress hairline: transform only, no re-render
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.__lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    // let the overlay unmount before the scroll starts
    setTimeout(() => scrollToId(id), open ? 120 : 0)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled && !open
            ? 'bg-paper/85 shadow-[0_1px_0_0_rgba(14,13,11,0.15)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        {/* reading progress */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-ink will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
        <div className="flex items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          {/* brand */}
          <button
            onClick={() => go('hero')}
            className="group flex items-center gap-3 text-left"
            aria-label="Back to top"
          >
            <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-ink bg-paper-deep">
              <img
                src={portrait}
                alt=""
                className="h-full w-full object-cover object-top grayscale transition-transform duration-500 group-hover:scale-110"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-sans text-[15px] font-bold uppercase tracking-wide text-ink">
                {profile.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/60">
                {profile.role} · Full Stack Developer
              </span>
            </span>
          </button>

          {/* desktop links */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {sections.map((s) => {
              const isActive = active === s.id
              return (
                <button
                  key={s.id}
                  onClick={() => go(s.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 font-sans text-[13px] font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                  }`}
                >
                  {s.nav}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-accent-green transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              ref={magCta}
              onClick={() => go('contact')}
              className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-ink-soft sm:inline-flex"
            >
              Let’s Connect
              <span aria-hidden="true" className="text-accent-gold">
                ✦
              </span>
            </button>

            {/* mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center border-2 border-ink lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-full bg-ink transition-transform duration-300 ${
                    open ? 'translate-y-1.5 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-full bg-ink transition-opacity duration-200 ${
                    open ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 h-0.5 w-full bg-ink transition-transform duration-300 ${
                    open ? '-translate-y-1.5 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-12 pt-24 text-paper lg:hidden"
          >
            <ul className="space-y-1">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                >
                  <button
                    onClick={() => go(s.id)}
                    className="flex w-full items-baseline gap-4 border-b border-paper/15 py-3 text-left"
                  >
                    <span className="font-mono text-xs text-paper/40">{s.num}</span>
                    <span className="font-display text-4xl uppercase tracking-tight">
                      {s.nav}
                    </span>
                    <span className="ml-auto font-jp text-sm text-paper/40">{s.jp}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
              {profile.location} · {profile.role}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
