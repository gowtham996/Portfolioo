import { motion } from 'framer-motion'
import { legend } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { LegendGlyph } from './ink/Illustrations'

const accentHex = {
  red: '#D6482B',
  blue: '#2B4CD6',
  gold: '#E0A82E',
  green: '#2E8B57',
  violet: '#5C5B8A',
}

/**
 * Mirrored "power-system" legends pinned to both edges of the hero, like a
 * manga index plate: small coloured glyph + tiny uppercase label per section.
 * Quiet by design — they double as navigation and fade out once the hero
 * scrolls away (the top nav takes over). xl and up only; below that the hero
 * renders a compact inline row instead.
 */
export default function SideLegend({ visible, active }) {
  return (
    <>
      <Legend side="left" visible={visible} active={active} />
      <Legend side="right" visible={visible} active={active} />
    </>
  )
}

function Legend({ side, visible, active }) {
  return (
    <motion.aside
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : side === 'left' ? -12 : 12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none', y: '-50%' }}
      className={`fixed top-[44%] z-30 hidden xl:block ${side === 'left' ? 'left-7' : 'right-7'}`}
      aria-hidden={visible ? undefined : 'true'}
    >
      <ul className="flex flex-col items-center gap-7">
        {legend.map((item, i) => {
          const isActive = active === item.id
          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + i * 0.08, duration: 0.5 }}
            >
              <button
                onClick={() => scrollToId(item.id)}
                aria-label={`Go to ${item.label}`}
                className={`group flex w-20 flex-col items-center gap-2 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <LegendGlyph
                  shape={item.shape}
                  color={accentHex[item.accent]}
                  className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="font-sans text-[8px] font-bold uppercase tracking-[0.18em] text-ink/70">
                  {item.label}
                </span>
              </button>
            </motion.li>
          )
        })}
      </ul>
    </motion.aside>
  )
}
