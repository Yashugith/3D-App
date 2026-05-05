import { useEffect, useRef, useState } from 'react'

/**
 * BabylonScene — mounts a Babylon.js scene into a canvas element.
 * 
 * Babylon.js is the "powerhouse engineer" of this app:
 * where Three.js paints the world, Babylon builds machines inside it.
 * 
 * Scene features:
 *   - PBR (Physically Based Rendering) material
 *   - Three orbiting point lights
 *   - ArcRotateCamera with touch support
 *   - Animated particle system
 *   - Shape switcher (sphere / box / torus)
 *   - Wireframe toggle
 */
export default function BabylonScene() {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const sceneRef  = useRef(null)
  const meshRef   = useRef(null)
  const [shape, setShape] = useState('sphere')
  const [wire,  setWire]  = useState(false)

  useEffect(() => {
    // Dynamically import Babylon to avoid SSR / chunk issues
    import('babylonjs').then((BABYLON) => {
      const canvas = canvasRef.current
      if (!canvas || engineRef.current) return

      const engine = new BABYLON.Engine(canvas, true, {
        preserveDrawingBuffer: true,
        stencil: true,
        adaptToDeviceRatio: true,
      })
      engineRef.current = engine

      const scene = new BABYLON.Scene(engine)
      scene.clearColor = new BABYLON.Color4(0.012, 0.016, 0.035, 1)
      sceneRef.current = scene

      // ── Camera ──────────────────────────────
      const camera = new BABYLON.ArcRotateCamera(
        'cam', -Math.PI / 2, Math.PI / 3, 5.5,
        BABYLON.Vector3.Zero(), scene
      )
      camera.attachControl(canvas, true)
      camera.lowerRadiusLimit = 3
      camera.upperRadiusLimit = 10
      camera.wheelPrecision = 50

      // ── Lights ──────────────────────────────
      const hemi = new BABYLON.HemisphericLight('hemi', new BABYLON.Vector3(0, 1, 0), scene)
      hemi.intensity = 0.2
      hemi.groundColor = new BABYLON.Color3(0.02, 0.02, 0.06)

      const pl1 = new BABYLON.PointLight('pl1', new BABYLON.Vector3(3, 3, 3), scene)
      pl1.diffuse  = new BABYLON.Color3(0, 0.9, 0.78)
      pl1.specular = new BABYLON.Color3(0, 0.9, 0.78)
      pl1.intensity = 2.5

      const pl2 = new BABYLON.PointLight('pl2', new BABYLON.Vector3(-3, -2, 2), scene)
      pl2.diffuse  = new BABYLON.Color3(0.48, 0.36, 1)
      pl2.specular = new BABYLON.Color3(0.48, 0.36, 1)
      pl2.intensity = 2

      const pl3 = new BABYLON.PointLight('pl3', new BABYLON.Vector3(0, -3, -2), scene)
      pl3.diffuse  = new BABYLON.Color3(1, 0.24, 0.63)
      pl3.specular = new BABYLON.Color3(1, 0.24, 0.63)
      pl3.intensity = 1.5

      // ── PBR Material ─────────────────────────
      const pbr = new BABYLON.PBRMaterial('pbr', scene)
      pbr.metallic  = 0.95
      pbr.roughness = 0.06
      pbr.albedoColor    = new BABYLON.Color3(0.04, 0.04, 0.1)
      pbr.emissiveColor  = new BABYLON.Color3(0, 0.12, 0.1)
      pbr.reflectivityColor = new BABYLON.Color3(0.9, 0.9, 0.9)

      // ── Initial mesh ─────────────────────────
      const sphere = BABYLON.MeshBuilder.CreateSphere('shape', { diameter: 2.2, segments: 64 }, scene)
      sphere.material = pbr
      meshRef.current = sphere

      // ── Orbit rings ───────────────────────────
      const ringColors = [
        new BABYLON.Color3(0, 0.9, 0.78),
        new BABYLON.Color3(0.48, 0.36, 1),
        new BABYLON.Color3(1, 0.24, 0.63),
      ]
      const rings = [3, 4, 5].map((d, i) => {
        const r = BABYLON.MeshBuilder.CreateTorus(`ring${i}`, { diameter: d * 2, thickness: 0.04, tessellation: 80 }, scene)
        const m = new BABYLON.StandardMaterial(`rm${i}`, scene)
        m.emissiveColor = ringColors[i]
        m.alpha = 0.45
        r.material = m
        r.rotation.x = [0.5, 0.1, 0.7][i]
        r.rotation.z = [0, 0.5, 0.3][i]
        return r
      })

      // ── Particle system ───────────────────────
      const ps = new BABYLON.ParticleSystem('ps', 600, scene)
      ps.particleTexture = new BABYLON.Texture('https://assets.babylonjs.com/textures/flare.png', scene)
      ps.emitter = BABYLON.Vector3.Zero()
      ps.minEmitBox = new BABYLON.Vector3(-3, -3, -3)
      ps.maxEmitBox = new BABYLON.Vector3(3, 3, 3)
      ps.color1 = new BABYLON.Color4(0, 0.9, 0.78, 0.8)
      ps.color2 = new BABYLON.Color4(0.48, 0.36, 1, 0.8)
      ps.colorDead = new BABYLON.Color4(0, 0, 0, 0)
      ps.minSize = 0.025; ps.maxSize = 0.07
      ps.minLifeTime = 2; ps.maxLifeTime = 5
      ps.emitRate = 80
      ps.direction1 = new BABYLON.Vector3(-0.8, 0.8, -0.8)
      ps.direction2 = new BABYLON.Vector3(0.8, 0.8, 0.8)
      ps.minEmitPower = 0.2; ps.maxEmitPower = 0.6
      ps.updateSpeed = 0.012
      ps.start()

      // ── Animate ───────────────────────────────
      let t = 0
      scene.registerBeforeRender(() => {
        t += 0.016
        if (meshRef.current) {
          meshRef.current.rotation.y += 0.007
          meshRef.current.rotation.x += 0.003
          meshRef.current.position.y = Math.sin(t * 0.8) * 0.22
        }
        pl1.position.x = Math.cos(t * 0.6) * 4
        pl1.position.z = Math.sin(t * 0.6) * 4
        pl2.position.x = Math.cos(t * 0.4 + Math.PI) * 4
        pl2.position.z = Math.sin(t * 0.4 + Math.PI) * 4
        pl3.position.y = Math.sin(t * 0.3) * 3

        rings[0].rotation.z += 0.004
        rings[1].rotation.x += 0.003
        rings[2].rotation.y += 0.005
      })

      engine.runRenderLoop(() => scene.render())
      window.addEventListener('resize', () => engine.resize())
    })

    return () => {
      if (engineRef.current) {
        engineRef.current.dispose()
        engineRef.current = null
        sceneRef.current  = null
        meshRef.current   = null
      }
    }
  }, [])

  // ── Shape switcher ────────────────────────────
  const switchShape = (type) => {
    import('babylonjs').then((BABYLON) => {
      if (!sceneRef.current || !meshRef.current) return
      const scene = sceneRef.current
      const oldMat = meshRef.current.material
      meshRef.current.dispose()

      let mesh
      switch (type) {
        case 'box':
          mesh = BABYLON.MeshBuilder.CreateBox('shape', { size: 2 }, scene)
          break
        case 'torus':
          mesh = BABYLON.MeshBuilder.CreateTorus('shape', { diameter: 2.8, thickness: 0.7, tessellation: 64 }, scene)
          break
        default:
          mesh = BABYLON.MeshBuilder.CreateSphere('shape', { diameter: 2.2, segments: 64 }, scene)
      }
      mesh.material = oldMat
      mesh.material.wireframe = wire
      meshRef.current = mesh
      setShape(type)
    })
  }

  const toggleWire = () => {
    const nw = !wire
    setWire(nw)
    if (meshRef.current && meshRef.current.material) {
      meshRef.current.material.wireframe = nw
    }
  }

  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '1' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', borderRadius: 16 }}
        touch-action="none"
      />
      {/* Controls */}
      <div style={{
        position: 'absolute', bottom: 16, left: 16,
        display: 'flex', gap: 8, flexWrap: 'wrap',
      }}>
        {['sphere','box','torus'].map(s => (
          <button
            key={s}
            onClick={() => switchShape(s)}
            style={{
              fontFamily: 'Orbitron',
              fontSize: '0.5rem',
              letterSpacing: '0.2em',
              padding: '8px 14px',
              borderRadius: 6,
              border: `1px solid ${shape === s ? '#00e5c8' : 'rgba(100,220,200,0.2)'}`,
              background: shape === s ? 'rgba(0,229,200,0.15)' : 'rgba(0,0,0,0.5)',
              color: shape === s ? '#00e5c8' : 'rgba(210,230,230,0.5)',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              textTransform: 'uppercase',
            }}
          >
            {s}
          </button>
        ))}
        <button
          onClick={toggleWire}
          style={{
            fontFamily: 'Orbitron',
            fontSize: '0.5rem',
            letterSpacing: '0.2em',
            padding: '8px 14px',
            borderRadius: 6,
            border: `1px solid ${wire ? '#ff3ca0' : 'rgba(255,60,160,0.2)'}`,
            background: wire ? 'rgba(255,60,160,0.15)' : 'rgba(0,0,0,0.5)',
            color: wire ? '#ff3ca0' : 'rgba(210,230,230,0.5)',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
          }}
        >
          WIRE
        </button>
      </div>
      {/* Badge */}
      <div style={{
        position: 'absolute', top: 14, right: 14,
        fontFamily: 'Orbitron', fontSize: '0.48rem', letterSpacing: '0.25em',
        color: '#ff3ca0',
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)',
        padding: '6px 12px', borderRadius: 4,
        border: '1px solid rgba(255,60,160,0.25)',
      }}>
        ◉ BABYLON.JS
      </div>
    </div>
  )
}
