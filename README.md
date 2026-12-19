# Gowtham Vallate — Portfolio

A manga-inspired editorial portfolio for **Gowtham Vallate**, AI Engineer.
Cream paper texture, a massive solid-ink display title, original black-ink
SVG artwork framing the hero, and restrained React Three Fiber accents shaded
with a custom manga screentone shader.

## Stack

- **React 18 + Vite** — fast dev/build
- **Tailwind CSS** — paper/ink design tokens in `tailwind.config.js`
- **Framer Motion** — scroll-reveal animations (`MotionConfig reducedMotion="user"`)
- **React Three Fiber + drei** — hero shard clusters (`src/three/HeroScene.jsx`),
  contact sigil (`src/three/InkSigil.jsx`), both using the halftone
  `ScreentoneMaterial` shader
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
├── App.jsx              # composition: nav, side legends, social dock, sections
├── index.css           # Tailwind layers, paper texture, screentone patch, base type
├── data/content.js     # SINGLE SOURCE OF TRUTH — all resume data
├── hooks/
│   ├── useLenis.js         # smooth scroll + scrollToId()
│   └── useActiveSection.js # drives the right-edge section legend
├── three/
│   ├── ScreentoneMaterial.js  # manga halftone shader (screen-space dot grid)
│   ├── HeroScene.jsx          # ink shard clusters behind the hero title
│   └── InkSigil.jsx           # caged icosahedron in the Contact section
├── hooks/useTilt.js      # 3D tilt for project / skill cards
└── components/
    ├── Nav, SideLegend, SocialDock, Grain, SectionLabel, SectionWipe, Reveal
    ├── ink/Illustrations.jsx   # original SVG art (mountains, pines, spires,
    │                           #   shadow forms, energy lines, shards…)
    └── Hero, About, Projects, Skills, Experience, Contact, Footer
```

## Editing content

All personal data (projects, skills, experience, links) lives in
`src/data/content.js`. Change it there — every section reads from it.

## Design notes

- The giant hero name is set in **Anton**, solid ink, revealed line by line.
  Note: an SVG reference filter on that element (e.g. `feTurbulence`) forces
  per-frame CPU rasterisation in Chrome once it sits inside a 3D transform,
  so decorative texture lives in the background layers instead.
- All illustrations are hand-authored inline SVG — **no licensed characters or
  third-party assets**.
- The 3D scenes cap DPR at 1.5, unmount when scrolled out of view, and are
  disabled for `prefers-reduced-motion`. The hero uses a lighter single-cluster
  layout below 768px.

## Deploy (Vercel)

Zero-config — `vercel.json` sets the Vite framework preset. Push to a Git repo
and import in Vercel, or run `vercel` from the CLI. Output dir is `dist/`.

### Contact form email

The contact form posts to the Vercel Function in `api/contact.js`, which sends
the message to `vallategowthamp@gmail.com` using Gmail SMTP. The existing email
link remains available as a fallback.

1. Turn on 2-Step Verification for the Gmail account and create an app password
   at https://myaccount.google.com/apppasswords.
2. In Vercel project settings, add environment variables `GMAIL_USER` (the full
   Gmail address) and `GMAIL_APP_PASSWORD` (the 16-character app password). Set
   them for the environments where the form should work, then redeploy.
3. Send a test message from the deployed site. The sender's address is placed
   in Reply-To so you can reply directly from Gmail.

Keep the app password out of Git and out of any `VITE_` environment variable.
`npm run dev` serves only the frontend, so its contact form cannot send mail;
use `vercel dev` or a Vercel deployment to test delivery.
