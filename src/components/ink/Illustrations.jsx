// ---------------------------------------------------------------------------
// Illustrations.jsx
// Original black-ink linework. Every path here is hand-authored abstract
// geometry — mountains, birds, ink splatter, chain, lightning, sun burst,
// registration marks. No licensed characters or third-party assets.
// All accept className / style so callers control size, colour, motion.
// ---------------------------------------------------------------------------

const ink = 'currentColor'

/* ---- Ink splatter: irregular blob + satellite droplets ------------------ */
export function InkSplatter({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill={ink} {...rest} aria-hidden="true">
      <path d="M96 26c14-6 33 2 38 17 4 12-3 21 6 33 8 11 26 12 30 27 5 17-9 33-26 36-14 3-22-6-36-4-15 2-24 15-40 12-18-3-30-20-25-37 4-13 17-15 21-28 4-12-4-24 4-36 7-11 20-11 28-20z" />
      <circle cx="164" cy="52" r="7" />
      <circle cx="176" cy="120" r="4" />
      <circle cx="40" cy="150" r="6" />
      <circle cx="150" cy="176" r="3.5" />
      <circle cx="28" cy="70" r="3" />
      <path d="M172 150c3-2 8-1 9 3 1 3-1 6-4 6-4 1-8-2-8-5 0-2 1-3 3-4z" />
    </svg>
  )
}

/* ---- Mountain range: layered ink ridgelines ----------------------------- */
export function Mountains({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 480 200" className={className} fill="none" stroke={ink} {...rest} aria-hidden="true">
      {/* far ridge */}
      <path d="M0 150 L70 96 L128 138 L196 70 L260 132 L330 82 L400 140 L480 92 L480 200 L0 200 Z"
        fill={ink} fillOpacity="0.08" strokeWidth="2" />
      {/* near ridge */}
      <path d="M0 176 L60 128 L110 160 L170 104 L232 158 L300 118 L360 170 L430 122 L480 160"
        strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {/* peak hatch lines */}
      <path d="M170 104 L150 150 M170 104 L192 150 M300 118 L286 158 M300 118 L318 158"
        strokeWidth="1.5" strokeOpacity="0.5" />
    </svg>
  )
}

/* ---- Birds: three ink brush-strokes in flight --------------------------- */
export function Birds({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" stroke={ink} strokeLinecap="round" {...rest} aria-hidden="true">
      <path d="M14 44 Q30 22 44 42 Q58 22 74 44" strokeWidth="4" />
      <path d="M84 74 Q98 56 110 72 Q122 56 136 74" strokeWidth="3.5" />
      <path d="M150 30 Q162 16 172 28 Q182 16 194 30" strokeWidth="3" />
    </svg>
  )
}

/* ---- Chain: interlocking ink links -------------------------------------- */
export function Chain({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 80 260" className={className} fill="none" stroke={ink} {...rest} aria-hidden="true">
      {[0, 60, 120, 180].map((y) => (
        <rect key={y} x="24" y={y + 8} width="32" height="56" rx="16" strokeWidth="6" />
      ))}
      {[52, 112, 172].map((y) => (
        <rect key={y} x="24" y={y} width="32" height="24" rx="12" strokeWidth="6" />
      ))}
    </svg>
  )
}

/* ---- Lightning: sharp ink bolt ------------------------------------------ */
export function Lightning({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 120 200" className={className} fill={ink} {...rest} aria-hidden="true">
      <path d="M70 4 L20 108 L54 108 L36 196 L104 76 L64 76 L92 4 Z" />
    </svg>
  )
}

/* ---- Sun burst: concentric ink rays (rising-sun style, abstract) -------- */
export function SunBurst({ className = '', rays = 24, ...rest }) {
  const cx = 100
  const cy = 100
  const lines = Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2
    return (
      <line
        key={i}
        x1={cx + Math.cos(a) * 30}
        y1={cy + Math.sin(a) * 30}
        x2={cx + Math.cos(a) * 96}
        y2={cy + Math.sin(a) * 96}
      />
    )
  })
  return (
    <svg viewBox="0 0 200 200" className={className} stroke={ink} strokeWidth="2" {...rest} aria-hidden="true">
      {lines}
      <circle cx={cx} cy={cy} r="24" fill={ink} />
    </svg>
  )
}

/* ---- Concentric wobble rings (ink ripple) ------------------------------- */
export function RippleRings({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke={ink} {...rest} aria-hidden="true">
      <circle cx="100" cy="100" r="30" strokeWidth="3" />
      <circle cx="100" cy="100" r="52" strokeWidth="2" strokeDasharray="6 5" />
      <circle cx="100" cy="100" r="74" strokeWidth="1.5" strokeOpacity="0.6" />
      <circle cx="100" cy="100" r="94" strokeWidth="1" strokeOpacity="0.35" />
    </svg>
  )
}

/* ---- Registration / crop mark (print corner) ---------------------------- */
export function CropMark({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 40 40" className={className} stroke={ink} strokeWidth="1.5" {...rest} aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="14" />
      <line x1="0" y1="20" x2="14" y2="20" />
      <circle cx="20" cy="20" r="7" fill="none" />
    </svg>
  )
}

/* ---- Small solid glyph used by the section legend ----------------------- */
export function LegendGlyph({ shape = 'square', className = '', color = ink }) {
  const common = { className, fill: color, 'aria-hidden': true, viewBox: '0 0 24 24' }
  switch (shape) {
    case 'triangle':
      return (
        <svg {...common}>
          <path d="M12 3 L22 20 L2 20 Z" />
        </svg>
      )
    case 'diamond':
      return (
        <svg {...common}>
          <path d="M12 2 L22 12 L12 22 L2 12 Z" />
        </svg>
      )
    case 'circle':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      )
    case 'cross':
      return (
        <svg {...common} fill="none" stroke={color} strokeWidth="4" strokeLinecap="square">
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
        </svg>
      )
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 1.8 L14.9 8.6 L22.2 9.2 L16.6 14 L18.3 21.2 L12 17.4 L5.7 21.2 L7.4 14 L1.8 9.2 L9.1 8.6 Z" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" />
        </svg>
      )
  }
}

/* ---- Pine cluster: ink-brush conifers (hero, bottom-left) --------------- */
export function Pines({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 320 240" className={className} fill={ink} {...rest} aria-hidden="true">
      {/* back trees, lighter */}
      <g fillOpacity="0.45">
        <path d="M40 240 L40 150 L22 158 L46 108 L32 112 L58 66 L48 70 L72 26 L96 70 L86 66 L112 112 L98 108 L122 158 L104 150 L104 240 Z" />
        <path d="M250 240 L250 170 L236 176 L256 136 L244 140 L266 100 L258 104 L278 68 L298 104 L290 100 L312 140 L300 136 L320 176 L306 170 L306 240 Z" />
      </g>
      {/* front tree */}
      <path d="M150 240 L150 130 L124 142 L158 84 L136 90 L172 34 L160 40 L190 -4 L220 40 L208 34 L244 90 L222 84 L256 142 L230 130 L230 240 Z" />
      {/* ground hatch */}
      <g stroke={ink} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M0 226 Q40 216 80 226 T160 226 T240 226 T320 226" />
        <path d="M12 236 L30 236 M60 234 L86 234 M200 236 L226 236 M270 234 L300 234" strokeOpacity="0.6" />
      </g>
    </svg>
  )
}

/* ---- Spired skyline: gothic silhouette (hero, bottom-right) ------------- */
export function Spires({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 360 260" className={className} fill={ink} {...rest} aria-hidden="true">
      <g fillOpacity="0.28">
        <path d="M0 260 L0 200 L24 200 L24 160 L34 130 L44 160 L44 200 L70 200 L70 150 L84 96 L98 150 L98 200 L120 200 L120 260 Z" />
        <path d="M260 260 L260 210 L282 210 L282 170 L292 140 L302 170 L302 210 L330 210 L330 180 L340 150 L350 180 L350 210 L360 210 L360 260 Z" />
      </g>
      <path d="M110 260 L110 176 L130 176 L130 120 L142 60 L154 120 L154 176 L172 176 L172 96 L184 20 L196 96 L196 176 L214 176 L214 120 L226 60 L238 120 L238 176 L258 176 L258 260 Z" />
      {/* window slits */}
      <g fill="#F5F2EC">
        <rect x="139" y="130" width="6" height="16" />
        <rect x="181" y="106" width="6" height="18" />
        <rect x="223" y="130" width="6" height="16" />
        <rect x="139" y="152" width="6" height="14" />
        <rect x="181" y="130" width="6" height="14" />
        <rect x="223" y="152" width="6" height="14" />
      </g>
      {/* flag lines */}
      <g stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M184 20 L184 4 L198 9 L184 14" />
        <path d="M142 60 L142 48" />
        <path d="M226 60 L226 48" />
      </g>
    </svg>
  )
}

/* ---- Shadow forms: angular charcoal silhouettes rising from the ground.
   Abstract "shadow-soldier" shapes — tapered shards that fade upward. Flip
   with -scale-x-100 for the opposite corner. -------------------------- */
export function ShadowForms({ className = '', id = 'sf', ...rest }) {
  return (
    <svg viewBox="0 0 420 520" className={className} {...rest} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="currentColor" stopOpacity="0.45" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id}-g)`}>
        <polygon points="18,520 62,520 34,250" />
        <polygon points="70,520 128,520 104,120" />
        <polygon points="132,520 176,520 168,300" />
        <polygon points="196,520 262,520 236,190" />
        <polygon points="270,520 306,520 300,360" />
        <polygon points="322,520 368,520 350,270" />
        <polygon points="378,520 410,520 404,400" />
      </g>
      {/* thin rising threads */}
      <g stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" fill="none">
        <path d="M52 420 L48 200" />
        <path d="M150 460 L142 260" />
        <path d="M284 440 L280 250" />
        <path d="M392 470 L388 330" />
      </g>
    </svg>
  )
}

/* ---- Energy lines: sparse thin diagonals + small tick fragments ------- */
export function EnergyLines({ className = '', ...rest }) {
  const lines = [
    [0, 360, 300, 40, 1],
    [60, 400, 380, 60, 0.7],
    [140, 400, 420, 100, 0.5],
    [500, 400, 800, 40, 1],
    [560, 400, 800, 120, 0.6],
  ]
  return (
    <svg viewBox="0 0 800 400" className={className} fill="none" stroke="currentColor" strokeLinecap="round" {...rest} aria-hidden="true">
      {lines.map(([x1, y1, x2, y2, o], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" strokeOpacity={o * 0.5} />
      ))}
      {/* fragments along the lines */}
      <g strokeWidth="1.5" strokeOpacity="0.6">
        <path d="M212 138 l10 -12 M226 120 l6 -8" />
        <path d="M620 250 l12 -14 M638 228 l6 -8" />
      </g>
    </svg>
  )
}

/* ---- Shard: a small angular fragment (static, scattered around the title) */
export function Shard({ className = '', variant = 0, ...rest }) {
  const shapes = [
    'M12 1 L23 18 L6 23 Z',
    'M2 6 L22 2 L14 22 Z',
    'M12 0 L24 12 L12 24 L0 12 Z',
    'M4 2 L22 8 L10 22 Z',
  ]
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest} aria-hidden="true">
      <path d={shapes[variant % shapes.length]} />
    </svg>
  )
}
