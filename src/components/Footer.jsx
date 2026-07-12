import { profile, contact } from '../data/content'
import { scrollToId } from '../hooks/useLenis'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t-2 border-ink px-5 py-8 sm:px-8 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 bg-accent-red" aria-hidden="true" />
          <span className="font-display text-lg uppercase tracking-tight text-ink">
            {profile.name}
          </span>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
          © {year} · {profile.role} · {profile.location}
        </p>

        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-widest">
          <a href={contact.github} target="_blank" rel="noreferrer noopener" className="link-draw text-ink/60 hover:text-ink">
            GH
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer noopener" className="link-draw text-ink/60 hover:text-ink">
            LI
          </a>
          <a href={`mailto:${contact.email}`} className="text-ink/60 hover:text-ink">
            ✉
          </a>
          <button
            onClick={() => scrollToId('hero')}
            className="text-ink/60 hover:text-ink"
            aria-label="Back to top"
          >
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  )
}
