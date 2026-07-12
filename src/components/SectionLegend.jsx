import { sections } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { LegendGlyph } from './ink/Illustrations'

const accentHex = {
  red: '#D6482B',
  blue: '#2B4CD6',
  gold: '#E0A82E',
  green: '#2E8B57',
}

const glyphShapes = ['square', 'triangle', 'diamond', 'circle', 'cross', 'square']

/**
 * Fixed right-edge "power-system legend" — a manga-style index of the page's
 * sections with small coloured glyph markers, section numbers, uppercase
 * labels, and a vertical Japanese accent. The active section lights up.
 * Doubles as navigation. Hidden below lg.
 */
export default function SectionLegend({ active }) {
  return (
    <aside className="fixed right-0 top-0 z-40 hidden h-screen w-16 flex-col items-center justify-between border-l border-ink/15 py-6 lg:flex">
      {/* top: vertical Japanese accent */}
      <span className="vlabel-jp text-[13px] font-bold tracking-widest text-ink/70">
        作品集 · 二〇二六
      </span>

      {/* middle: section legend */}
      <ul className="flex flex-col items-center gap-4">
        {sections.map((s, i) => {
          const isActive = active === s.id
          return (
            <li key={s.id}>
              <button
                onClick={() => scrollToId(s.id)}
                aria-label={`Go to ${s.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="group flex flex-col items-center gap-1"
              >
                <LegendGlyph
                  shape={glyphShapes[i % glyphShapes.length]}
                  color={isActive ? accentHex[s.accent] : '#0E0D0B'}
                  className={`h-3 w-3 transition-all duration-300 ${
                    isActive ? 'scale-125' : 'opacity-30 group-hover:opacity-70'
                  }`}
                />
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums transition-colors ${
                    isActive ? 'text-ink' : 'text-ink/30 group-hover:text-ink/60'
                  }`}
                >
                  {s.num}
                </span>
                <span
                  className={`vlabel font-mono text-[9px] uppercase tracking-[0.3em] transition-colors ${
                    isActive ? 'text-ink' : 'text-ink/25 group-hover:text-ink/50'
                  }`}
                >
                  {s.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* bottom: progress tick */}
      <div className="flex flex-col items-center gap-3">
        <span className="h-14 w-px bg-ink/30" />
        <span className="vlabel font-mono text-[10px] uppercase tracking-widest text-ink/60">
          Scroll
        </span>
      </div>
    </aside>
  )
}
