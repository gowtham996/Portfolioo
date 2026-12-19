import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Outlines } from '@react-three/drei'
import { gsap } from '../lib/gsap'
import './ScreentoneMaterial'

/**
 * The hero's one 3D element: two clusters of angular ink shards, shaded with
 * manga screentone and inked outlines, framing the title from behind. They
 * rotate very slowly, ease a little toward the pointer, and sink as the hero
 * scrolls away. Stamped in once on load. Runs only while the hero is in view
 * and motion is allowed.
 */

const INK = '#0e0d0b'
const pointer = { x: 0, y: 0 } // window-level, since the canvas ignores events

/** Eased stamp-in on mount. */
function useStampIn(ref, delay = 0) {
  useLayoutEffect(() => {
    const obj = ref.current
    if (!obj) return
    obj.scale.setScalar(0)
    const tween = gsap.to(obj.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 1.6,
      delay,
      ease: 'expo.out',
    })
    return () => tween.kill()
  }, [ref, delay])
}

// elongated octahedron = crystal shard
const SHARDS = [
  { p: [0, 0, 0], r: [0.1, 0.4, 0.12], s: [0.42, 1.9, 0.42] },
  { p: [0.85, -0.5, 0.2], r: [0.2, 1.2, -0.35], s: [0.26, 1.15, 0.26] },
  { p: [-0.7, -0.35, -0.3], r: [-0.15, 0.6, 0.3], s: [0.22, 1.0, 0.22] },
  { p: [0.35, 0.9, -0.5], r: [0.5, 0.2, -0.6], s: [0.16, 0.7, 0.16] },
  { p: [-0.3, -1.1, 0.4], r: [0.9, 0.1, 0.4], s: [0.14, 0.55, 0.14] },
]

function ShardCluster({ position, scale = 1, delay = 0, spin = 0.05, mirror = false }) {
  const group = useRef()
  const inner = useRef()
  const dpr = useThree((s) => s.viewport.dpr)
  useStampIn(group, delay)

  useFrame((_, dt) => {
    if (inner.current) inner.current.rotation.y += dt * spin * (mirror ? -1 : 1)
  })

  return (
    <group ref={group} position={position}>
      <Float speed={0.6} rotationIntensity={0.12} floatIntensity={0.35}>
        <group ref={inner} scale={[mirror ? -scale : scale, scale, scale]}>
          {SHARDS.map((sh, i) => (
            <mesh key={i} position={sh.p} rotation={sh.r} scale={sh.s}>
              <octahedronGeometry args={[1, 0]} />
              <screentoneMaterial uDpr={dpr} uCell={6} uRim={0.3} transparent uOpacity={0.85} />
              <Outlines thickness={0.05} color={INK} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  )
}

/** Camera rig: gentle pointer ease + scroll sink. */
function Rig() {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 1)))
    const tx = pointer.x * 0.35
    const ty = pointer.y * 0.2 - progress * 3
    camera.position.x += (tx - camera.position.x) * 0.04
    camera.position.y += (ty - camera.position.y) * 0.04
    look.set(0, -progress * 1.5, 0)
    camera.lookAt(look)
  })
  return null
}

function Scene({ mobile }) {
  // Place the clusters relative to the visible width so they frame the title
  // from the sides on any aspect ratio instead of sitting at fixed x offsets.
  const vw = useThree((s) => s.viewport.width)
  const side = Math.max(4.6, vw * 0.43)
  return (
    <>
      <Rig />
      {mobile ? (
        <ShardCluster position={[0, -4.2, -2]} scale={0.55} delay={0.5} />
      ) : (
        <>
          <ShardCluster position={[side, -0.6, -2.5]} scale={0.85} delay={0.5} />
          <ShardCluster position={[-side * 1.04, -0.9, -3.5]} scale={0.7} delay={0.7} mirror />
        </>
      )}
    </>
  )
}

export default function HeroScene({ className = '' }) {
  const wrap = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 767px)')
    const update = () => {
      setEnabled(!reduced.matches)
      setMobile(narrow.matches)
    }
    update()
    reduced.addEventListener('change', update)
    narrow.addEventListener('change', update)
    return () => {
      reduced.removeEventListener('change', update)
      narrow.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled || !wrap.current) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.02,
    })
    obs.observe(wrap.current)
    return () => obs.disconnect()
  }, [enabled])

  useEffect(() => {
    const move = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      {enabled && inView && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 10.5], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          style={{ background: 'transparent' }}
        >
          <Scene mobile={mobile} />
        </Canvas>
      )}
    </div>
  )
}
