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
        <svg {...common} fill="none" stroke={color} strokeWidth="3">
          <line x1="4" y1="4" x2="20" y2="20" />
          <line x1="20" y1="4" x2="4" y2="20" />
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
