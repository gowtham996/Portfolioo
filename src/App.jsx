import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ScrollTrigger } from './lib/gsap'
import { useLenis } from './hooks/useLenis'
import { useActiveSection } from './hooks/useActiveSection'
import { sections } from './data/content'

import Cursor from './components/Cursor'
import SectionWipe from './components/SectionWipe'
import Grain from './components/Grain'
import AmbientBackground from './components/AmbientBackground'
import Nav from './components/Nav'
import SideLegend from './components/SideLegend'
import SocialDock from './components/SocialDock'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const sectionIds = sections.map((s) => s.id)

/** Thin rounded frame around the viewport — the "printed plate" edge. */
function PlateFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-2 z-[45] hidden rounded-2xl border border-ink/25 lg:block"
    />
  )
}

export default function App() {
  useLenis()
  const active = useActiveSection(sectionIds)

  // Hero-only chrome (side legends) fades once the hero is half scrolled away.
  const [inHero, setInHero] = useState(true)
  useEffect(() => {
    const onScroll = () => setInHero(window.scrollY < window.innerHeight * 0.45)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Pinned/scrubbed distances depend on final font metrics — refresh once
  // the display fonts finish loading.
  useEffect(() => {
    document.fonts?.ready?.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AmbientBackground />
      <Grain />
      <Cursor />
      <PlateFrame />

      <Nav active={active} />
      <SideLegend visible={inHero} active={active} />
      <SocialDock />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <SectionWipe label="Works" jp="作品" motto="Arise" />
        <Projects />
        <SectionWipe label="Arsenal" jp="技術" motto="Ego" />
        <Skills />
        <Experience />
        <SectionWipe label="Contact" jp="連絡" motto="Level up" />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  )
}
