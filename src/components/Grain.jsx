/**
 * Fixed, non-interactive paper texture that sits above the background but
 * below all content: fine film grain + a faint halftone dot field.
 */
export default function Grain() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {/* oversized so the drift animation never exposes an edge */}
      <div className="grain-layer grain-animate absolute -inset-[25%] opacity-[0.06] mix-blend-multiply" />
      <div className="halftone-layer absolute inset-0 opacity-40" />
      {/* soft vignette to pull focus toward the centre column */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 30%, transparent 60%, rgba(14,13,11,0.05) 100%)',
        }}
      />
    </div>
  )
}
