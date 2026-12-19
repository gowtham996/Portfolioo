import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Outlines } from '@react-three/drei'
import './ScreentoneMaterial'

const INK = '#0e0d0b'

/**
 * Small "sigil" scene for the Contact section: a screentone icosahedron
 * caged by three orbiting ink rings. Pauses when scrolled out of view.
 */
function Sigil() {
  const core = useRef()
  const cage = useRef()
  const dpr = useThree((s) => s.viewport.dpr)
  useFrame((state, dt) => {
    if (core.current) {
      core.current.rotation.y += dt * 0.4
      core.current.rotation.x += dt * 0.15
    }
    if (cage.current) {
      cage.current.rotation.y -= dt * 0.25
      cage.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.5
    }
  })
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.15, 1]} />
        <screentoneMaterial uDpr={dpr} uCell={5.5} uRim={0.7} />
        <Outlines thickness={0.05} color={INK} />
      </mesh>
      <group ref={cage}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[(i * Math.PI) / 3, (i * Math.PI) / 4, 0]}>
            <torusGeometry args={[1.9 + i * 0.22, 0.02, 6, 120]} />
            <meshBasicMaterial color={INK} transparent opacity={0.7 - i * 0.18} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function InkSigil({ className = '' }) {
  const wrap = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    setEnabled(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!enabled || !wrap.current) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.05,
    })
    obs.observe(wrap.current)
    return () => obs.disconnect()
  }, [enabled])

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      {enabled && inView && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          style={{ background: 'transparent' }}
        >
          <Sigil />
        </Canvas>
      )}
    </div>
  )
}
