import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { ScrollTrigger } from './lib/gsap'
import { useLenis } from './hooks/useLenis'
import { useActiveSection } from './hooks/useActiveSection'
import { sections } from './data/content'

import Cursor from './components/Cursor'
import SectionWipe from './components/SectionWipe'
import Grain from './components/Grain'
import SocialRail from './components/SocialRail'
import SectionLegend from './components/SectionLegend'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const sectionIds = sections.map((s) => s.id)

/**
 * Defines the reusable SVG filters referenced from CSS:
 *   #rough-ink — feTurbulence + displacement giving the hero display type a
 *   distressed, hand-inked edge. Rendered once, invisibly.
 */
function SvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      className="absolute"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="rough-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.018"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}

export default function App() {
  useLenis()
  const active = useActiveSection(sectionIds)

  // Pinned/scrubbed distances depend on final font metrics — refresh once
  // the display fonts finish loading.
  useEffect(() => {
    document.fonts?.ready?.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SvgDefs />
      <Grain />
      <Cursor />

      <SocialRail />
      <SectionLegend active={active} />

      {/* main column is inset on large screens to clear the fixed rails */}
      <main className="relative z-10 lg:mx-14 lg:px-2">
        <Hero />
        <About />
        <SectionWipe label="Works" jp="作品" />
        <Projects />
        <SectionWipe label="Arsenal" jp="技術" />
        <Skills />
        <Experience />
        <SectionWipe label="Contact" jp="連絡" />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  )
}
