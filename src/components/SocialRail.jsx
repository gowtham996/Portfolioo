import { contact } from '../data/content'

/* Inline monoline icons — original, no icon-font dependency. */
function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.22-3.37-1.22-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props} aria-hidden="true">
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9h4v12H3V9Zm6 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9V9Z" />
    </svg>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  )
}

const links = [
  { id: 'github', href: contact.github, label: 'GitHub', Icon: GitHubIcon },
  { id: 'linkedin', href: contact.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
  { id: 'email', href: `mailto:${contact.email}`, label: 'Email', Icon: MailIcon },
]

/**
 * Fixed left-edge social rail. Hidden on small screens (icons move into the
 * Contact section / footer there).
 */
export default function SocialRail() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-14 flex-col items-center justify-between border-r border-ink/15 py-6 lg:flex">
      {/* top: registration dot */}
      <span className="h-2.5 w-2.5 rounded-full bg-accent-red" />

      {/* middle: icon stack */}
      <ul className="flex flex-col items-center gap-5">
        {links.map(({ id, href, label, Icon }) => (
          <li key={id}>
            <a
              href={href}
              target={id === 'email' ? undefined : '_blank'}
              rel="noreferrer noopener"
              aria-label={label}
              className="group grid h-9 w-9 place-items-center text-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Icon className="h-5 w-5 transition-opacity group-hover:opacity-60" />
            </a>
          </li>
        ))}
      </ul>

      {/* bottom: vertical "connect" tag + line */}
      <div className="flex flex-col items-center gap-3">
        <span className="vlabel font-mono text-[10px] uppercase text-ink/60">
          Connect
        </span>
        <span className="h-14 w-px bg-ink/30" />
      </div>
    </aside>
  )
}
