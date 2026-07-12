import { Suspense, useMemo, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'

/**
 * The ONE 3D accent on the page: a slowly rotating wireframe polyhedron drawn
 * in ink, so it reads like a rotating pen-and-ink object rather than a shaded
 * model. Intentionally lightweight:
 *   - low-poly icosahedron (detail 1)
 *   - dpr capped at 1.5
 *   - continuous frameloop only while in view (unmounts otherwise)
 *   - fully disabled for prefers-reduced-motion and narrow screens
 */

const INK = '#0E0D0B'

function Polyhedron() {
  const tilt = useRef() // outer group: eases toward the pointer (parallax)
  const spin = useRef() // inner group: constant rotation

  useFrame((state, delta) => {
    if (spin.current) {
      spin.current.rotation.y += delta * 0.25
      spin.current.rotation.x += delta * 0.08
    }
    if (tilt.current) {
      // ease the whole object toward the pointer for a subtle parallax
      const tx = state.pointer.y * 0.22
      const ty = state.pointer.x * 0.22
      tilt.current.rotation.x += (tx - tilt.current.rotation.x) * 0.05
      tilt.current.rotation.y += (ty - tilt.current.rotation.y) * 0.05
    }
  })

  const geo = useMemo(() => [1.35, 1], [])

  return (
    <group ref={tilt}>
      <group ref={spin}>
        {/* wireframe body */}
        <mesh>
          <icosahedronGeometry args={geo} />
          <meshBasicMaterial color={INK} wireframe transparent opacity={0.32} />
          {/* crisp outer edges for the "inked" look */}
          <Edges threshold={12} color={INK} />
        </mesh>
        {/* inner core */}
        <mesh scale={0.42}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={INK} wireframe transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  )
}

export default function InkObject({ className = '' }) {
  const wrapRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [inView, setInView] = useState(true)

  // Gate: only run on wider screens with motion allowed.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wide = window.matchMedia('(min-width: 768px)').matches
    setEnabled(!reduced && wide)
  }, [])

  // Pause (unmount canvas) when the hero scrolls away.
  useEffect(() => {
    if (!enabled || !wrapRef.current) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    )
    obs.observe(wrapRef.current)
    return () => obs.disconnect()
  }, [enabled])

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      {enabled && inView && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          style={{ background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <Polyhedron />
          </Suspense>
        </Canvas>
      )}
    </div>
  )
}
