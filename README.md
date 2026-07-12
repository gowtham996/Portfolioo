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
