# Gowtham Vallate — Portfolio

A manga-inspired brutalist portfolio for **Gowtham Vallate**, AI Engineer.
Cream paper texture, massive distressed display type, original black-ink SVG
illustrations, and a single lightweight React Three Fiber accent.

## Stack

- **React 18 + Vite** — fast dev/build
- **Tailwind CSS** — paper/ink design tokens in `tailwind.config.js`
- **Framer Motion** — scroll-reveal animations (`MotionConfig reducedMotion="user"`)
- **React Three Fiber + drei** — the one 3D accent (`src/three/InkObject.jsx`)
- **Lenis** — smooth scroll

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # preview the production build
```

## Structure

```
src/
├── main.jsx              # entry
├── App.jsx              # composition + SVG "rough-ink" filter + rails
├── index.css           # Tailwind layers, paper texture, base type
├── data/content.js     # SINGLE SOURCE OF TRUTH — all resume data
├── hooks/
│   ├── useLenis.js         # smooth scroll + scrollToId()
│   └── useActiveSection.js # drives the right-edge section legend
├── three/InkObject.jsx  # rotating wireframe polyhedron (perf-guarded)
└── components/
    ├── Grain, SocialRail, SectionLegend, SectionLabel, Reveal
    ├── ink/Illustrations.jsx   # original SVG art (mountains, birds, splatter…)
    └── Hero, About, Projects, Skills, Experience, Contact, Footer
```

## Editing content

All personal data (projects, skills, experience, links) lives in
`src/data/content.js`. Change it there — every section reads from it.

## Design notes

- The giant hero name uses **Anton** with an SVG `feTurbulence` displacement
  filter (`#rough-ink`) for a distressed, hand-inked edge.
- All illustrations are hand-authored inline SVG — **no licensed characters or
  third-party assets**.
- The 3D object caps DPR at 1.5, unmounts when scrolled out of view, and is
  disabled entirely for `prefers-reduced-motion` and screens below 768px, so it
  never impacts mobile performance.

## Deploy (Vercel)

Zero-config — `vercel.json` sets the Vite framework preset. Push to a Git repo
and import in Vercel, or run `vercel` from the CLI. Output dir is `dist/`.

## Enquiry form (Supabase + Resend)

The contact form (`src/components/EnquiryForm.jsx`) posts to a Vercel
serverless function (`api/contact.js`), which saves the message to Supabase
and emails you a notification via Resend. One-time setup:

**1. Supabase** — create a free project at [supabase.com](https://supabase.com),
then run this in the SQL Editor:

```sql
create table enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null
);

alter table enquiries enable row level security;
```

RLS is enabled with no policies — that's intentional. The function writes
using the **service role key** (server-side only), which bypasses RLS, so the
table stays unreadable/unwritable from the browser. View messages any time in
Supabase's Table Editor. Grab `SUPABASE_URL` and the `service_role` key from
Project Settings -> API.

**2. Resend** — create a free account at [resend.com](https://resend.com) and
grab an API key from the dashboard. Without verifying your own sending
domain, you can only send *from* `onboarding@resend.dev`, and Resend's
sandbox will only deliver *to* the email address you signed up with — that's
fine here since notifications go to your own inbox. Verify a domain later if
you want a custom "from" address.

**3. Environment variables** — copy `.env.example` to `.env` for local dev
(`vercel dev`), and add the same five keys under Vercel Project Settings ->
Environment Variables for production:

```
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
CONTACT_EMAIL_FROM
CONTACT_EMAIL_TO
```

If these aren't set, the form fails gracefully with "Server is not
configured yet" instead of a crash.
