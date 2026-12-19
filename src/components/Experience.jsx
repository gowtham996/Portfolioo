import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import { experience } from '../data/content'

function TimelineItem({ job, last }) {
  return (
    <Reveal className="relative pl-10 sm:pl-14">
      {/* rail */}
      {!last && (
        <span
          className="absolute left-[7px] top-3 h-full w-0.5 bg-ink/20 sm:left-[11px]"
          aria-hidden="true"
        />
      )}
      {/* node */}
      <span
        className={`absolute left-0 top-2 grid h-4 w-4 place-items-center border-2 border-ink sm:h-6 sm:w-6 ${
          job.current ? 'bg-accent-red' : 'bg-paper'
        }`}
        aria-hidden="true"
      >
        {job.current && <span className="h-1.5 w-1.5 bg-paper" />}
      </span>

      <div className="pb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">
            {job.role}
          </h3>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/55">
            {job.period}
          </span>
        </div>

        <p className="mt-1 flex items-center gap-2 font-sans text-base font-bold text-ink/80">
          {job.company}
          <span className="font-mono text-xs font-normal text-ink/45">
            · {job.location}
          </span>
          {job.current && (
            <>
              <span className="border border-accent-red px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent-red">
                Now
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-violet">
                ▲ Level up
              </span>
            </>
          )}
        </p>

        <ul className="mt-4 space-y-2.5">
          {job.points.map((pt, idx) => (
            <li
              key={idx}
              className="flex gap-3 font-sans text-sm leading-relaxed text-ink/75 md:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink/40"
              />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <SectionLabel num="04" label="Record" jp="経歴" accent="green" />

        <div className="mt-4 max-w-3xl">
          {experience.map((job, i) => (
            <TimelineItem
              key={job.id}
              job={job}
              last={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
