import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionLabel from './SectionLabel'
import { skillGroups } from '../data/content'

const accentText = {
  red: 'text-accent-red',
  blue: 'text-accent-blue',
  gold: 'text-accent-gold',
  green: 'text-accent-green',
}
const accentBg = {
  red: 'bg-accent-red',
  blue: 'bg-accent-blue',
  gold: 'bg-accent-gold',
  green: 'bg-accent-green',
}

function SkillGroup({ group, i }) {
  return (
    <RevealItem className="h-full">
      <div className="h-full border-2 border-ink bg-paper p-6 transition-transform duration-300 ease-out hover:-translate-y-1 hover:-rotate-1 hover:shadow-[6px_6px_0_0_#0E0D0B]">
      <div className="mb-4 flex items-center justify-between border-b border-ink/20 pb-3">
        <div className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 ${accentBg[group.accent]}`} aria-hidden="true" />
          <h3 className="font-display text-lg uppercase tracking-tight text-ink sm:text-xl">
            {group.label}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-jp text-sm text-ink/45">{group.jp}</span>
          <span className="font-mono text-[10px] text-ink/35">
            {String(i + 1).padStart(2, '0')}
          </span>
        </div>
      </div>

      <ul className="flex flex-wrap gap-x-2 gap-y-2.5">
        {group.items.map((item) => (
          <li
            key={item}
            className="font-mono text-[13px] leading-none text-ink/80 transition-colors hover:text-ink"
          >
            <span className={`${accentText[group.accent]} mr-0.5`}>·</span>
            {item}
          </li>
        ))}
      </ul>
      </div>
    </RevealItem>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel num="03" label="Arsenal" jp="技術" accent="gold" />

        <Reveal className="mb-8">
          <p className="max-w-2xl font-sans text-base text-ink/70 md:text-lg">
            The toolkit behind the systems — from retrieval and agents down to
            the databases, deployment, and fundamentals.
          </p>
        </Reveal>

        <RevealGroup
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.06}
        >
          {skillGroups.map((g, i) => (
            <SkillGroup key={g.id} group={g} i={i} />
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
