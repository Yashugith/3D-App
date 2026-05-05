import { useRef, Suspense, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Float, Stars } from '@react-three/drei'

/** Camera moves forward as user scrolls */
function CameraScroll() {
  const { camera } = useThree()
  const scroll = useRef(0)
  useEffect(() => {
    const fn = () => { scroll.current = window.scrollY }
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useFrame(() => {
    const tz = 8 - scroll.current * 0.004
    camera.position.z += (tz - camera.position.z) * 0.04
    camera.position.y += (-scroll.current * 0.001 - camera.position.y) * 0.04
  })
  return null
}

/** Single floating geo piece */
function GeoObject({ position, type, color, speed }) {
  const solid = useRef()
  const wire  = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed
    if (solid.current) { solid.current.rotation.x = t * 0.3; solid.current.rotation.y = t * 0.5 }
    if (wire.current)  { wire.current.rotation.copy(solid.current.rotation) }
  })
  const Geo = () => {
    switch (type) {
      case 'knot':  return <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      case 'ico':   return <icosahedronGeometry args={[1, 1]} />
      case 'oct':   return <octahedronGeometry args={[1, 0]} />
      case 'torus': return <torusGeometry args={[1, 0.35, 16, 50]} />
      default:      return <boxGeometry args={[1.5, 1.5, 1.5]} />
    }
  }
  return (
    <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.1}>
      <group position={position}>
        <mesh ref={solid}>
          <Geo />
          <meshStandardMaterial color="#050515" metalness={0.98} roughness={0.04}
            emissive={color} emissiveIntensity={0.18} />
        </mesh>
        <mesh ref={wire}>
          <Geo />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.14} />
        </mesh>
      </group>
    </Float>
  )
}

/** Wraps objects in a group that tilts with mouse */
function MouseParallax({ children }) {
  const g = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const fn = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', fn)
    return () => window.removeEventListener('mousemove', fn)
  }, [])
  useFrame(() => {
    if (!g.current) return
    g.current.rotation.y += (mouse.current.x * 0.15 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-mouse.current.y * 0.1 - g.current.rotation.x) * 0.05
  })
  return <group ref={g}>{children}</group>
}

const OBJECTS = [
  { position: [0,    0,   0],  type: 'knot',  color: '#00e5c8', speed: 0.3 },
  { position: [-4,   1,  -4],  type: 'ico',   color: '#7c5cfc', speed: 0.5 },
  { position: [4,   -1,  -4],  type: 'oct',   color: '#ff3ca0', speed: 0.4 },
  { position: [-3,  -2,  -8],  type: 'torus', color: '#00e5c8', speed: 0.6 },
  { position: [3,    2,  -8],  type: 'ico',   color: '#7c5cfc', speed: 0.35 },
  { position: [0,   -3, -14],  type: 'knot',  color: '#ff3ca0', speed: 0.25 },
]

function Lights() {
  const l1 = useRef(), l2 = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (l1.current) l1.current.position.set(Math.cos(t*0.5)*6, 3, Math.sin(t*0.5)*6)
    if (l2.current) l2.current.position.set(Math.cos(t*0.4+Math.PI)*6, -3, Math.sin(t*0.4+Math.PI)*6)
  })
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight ref={l1} color="#00e5c8" intensity={4} distance={16} />
      <pointLight ref={l2} color="#7c5cfc" intensity={3} distance={16} />
      <pointLight color="#ff3ca0" intensity={2} position={[0,0,-6]} distance={14} />
    </>
  )
}

export default function ExperienceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 65 }}
      style={{ position: 'absolute', inset: 0, zIndex: 1 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Lights />
        <Stars radius={80} depth={60} count={3000} factor={3} fade speed={0.3} />
        <CameraScroll />
        <MouseParallax>
          {OBJECTS.map((o, i) => <GeoObject key={i} {...o} />)}
        </MouseParallax>
      </Suspense>
    </Canvas>
  )
}
