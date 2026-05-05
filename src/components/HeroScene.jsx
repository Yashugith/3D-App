import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Stars } from '@react-three/drei'

/** Central torus knot — the signature hero shape */
function CenterKnot() {
  const solid = useRef()
  const wire  = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (solid.current) {
      solid.current.rotation.y = t * 0.12
      solid.current.rotation.x = Math.sin(t * 0.2) * 0.15
    }
    if (wire.current) wire.current.rotation.copy(solid.current.rotation)
  })

  return (
    <Float speed={1.4} floatIntensity={0.5} rotationIntensity={0.2}>
      <group>
        <mesh ref={solid}>
          <torusKnotGeometry args={[1.2, 0.35, 128, 32]} />
          <meshStandardMaterial
            color="#050520"
            metalness={0.95}
            roughness={0.05}
            emissive="#00e5c8"
            emissiveIntensity={0.08}
          />
        </mesh>
        <mesh ref={wire}>
          <torusKnotGeometry args={[1.22, 0.355, 128, 32]} />
          <meshBasicMaterial color="#00e5c8" wireframe transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

/** Three orbiting rings */
function OrbitalRings() {
  const r1 = useRef(), r2 = useRef(), r3 = useRef()
  useFrame(() => {
    if (r1.current) r1.current.rotation.z += 0.004
    if (r2.current) r2.current.rotation.x += 0.003
    if (r3.current) r3.current.rotation.y += 0.005
  })
  return (
    <>
      {[
        { ref: r1, r: 2.4, color: '#00e5c8', rotX: 0.5, opacity: 0.55 },
        { ref: r2, r: 3.1, color: '#7c5cfc', rotX: 0.0, opacity: 0.40 },
        { ref: r3, r: 3.8, color: '#ff3ca0', rotX: 0.8, opacity: 0.30 },
      ].map(({ ref, r, color, rotX, opacity }, i) => (
        <mesh key={i} ref={ref} rotation={[rotX, 0, i * 0.4]}>
          <torusGeometry args={[r, 0.012, 8, 100]} />
          <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
      ))}
    </>
  )
}

/** Orbiting point lights */
function Lights() {
  const l1 = useRef(), l2 = useRef(), l3 = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (l1.current) l1.current.position.set(Math.cos(t * 0.6) * 5, Math.sin(t * 0.4) * 2, Math.sin(t * 0.6) * 5)
    if (l2.current) l2.current.position.set(Math.cos(t * 0.4 + Math.PI) * 5, -1, Math.sin(t * 0.4 + Math.PI) * 5)
    if (l3.current) l3.current.position.set(0, Math.sin(t * 0.3) * 4, -3)
  })
  return (
    <>
      <ambientLight intensity={0.18} />
      <pointLight ref={l1} color="#00e5c8" intensity={3} distance={14} />
      <pointLight ref={l2} color="#7c5cfc" intensity={2.5} distance={14} />
      <pointLight ref={l3} color="#ff3ca0" intensity={1.5} distance={12} />
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 58 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Lights />
        <Stars radius={80} depth={50} count={4000} factor={4} fade speed={0.5} />
        <CenterKnot />
        <OrbitalRings />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          rotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  )
}
