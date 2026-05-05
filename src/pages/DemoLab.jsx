import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const BabylonScene = lazy(() => import('../components/BabylonScene'))

export default function DemoLab() {
  return (
    <div style={{
      minHeight: '100vh',
      padding: '120px 6vw 80px',
      background: 'linear-gradient(180deg, #030508, #06040f)',
      position: 'relative', zIndex: 10,
    }}>
      {/* Accent glow */}
      <div style={{
        position: 'absolute', top: -100, right: -100,
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(255,60,160,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 60 }}
        >
          <p className="section-label">BABYLON.JS ENGINE</p>
          <h1 style={{
            fontFamily: 'Orbitron', fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.05, marginBottom: 20,
          }}>
            The Demo<br />
            <span style={{
              background: 'linear-gradient(135deg, #ff3ca0, #7c5cfc)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Laboratory</span>
          </h1>
          <p style={{
            fontSize: '1rem', color: 'rgba(210,230,230,0.55)',
            maxWidth: 560, lineHeight: 1.85,
          }}>
            Babylon.js is the heavy machinery of this app — a full-featured 
            3D engine with PBR rendering, particle systems, and physics.
            Interact with the scene using the controls below the canvas.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 48, alignItems: 'start',
        }}>

          {/* Left — Babylon canvas */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <Suspense fallback={
              <div className="glass" style={{
                width: '100%', aspectRatio: '1',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 16,
              }}>
                <div style={{
                  fontFamily: 'Orbitron', fontSize: '0.6rem',
                  letterSpacing: '0.3em', color: '#00e5c8',
                  animation: 'pulse 2s infinite',
                }}>
                  LOADING ENGINE...
                </div>
              </div>
            }>
              <BabylonScene />
            </Suspense>
          </motion.div>

          {/* Right — info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {/* Engine card */}
            <div className="glass" style={{ padding: '28px 28px' }}>
              <div style={{
                fontFamily: 'Orbitron', fontSize: '0.55rem',
                letterSpacing: '0.3em', color: '#ff3ca0', marginBottom: 12,
              }}>◉ ENGINE STATUS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { k: 'RENDERER',  v: 'WebGL2' },
                  { k: 'MATERIAL',  v: 'PBR (Physically Based)' },
                  { k: 'PARTICLES', v: '600 active' },
                  { k: 'FPS TARGET',v: '60fps' },
                  { k: 'SHADOWS',   v: 'Dynamic soft' },
                ].map(({ k, v }) => (
                  <div key={k} style={{
                    display: 'flex', justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    paddingBottom: 8,
                  }}>
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: '0.72rem',
                      color: 'rgba(210,230,230,0.4)', letterSpacing: '0.1em',
                    }}>{k}</span>
                    <span style={{
                      fontFamily: 'JetBrains Mono', fontSize: '0.72rem',
                      color: '#00e5c8',
                    }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactions guide */}
            <div className="glass" style={{ padding: '28px 28px' }}>
              <div style={{
                fontFamily: 'Orbitron', fontSize: '0.55rem',
                letterSpacing: '0.3em', color: '#7c5cfc', marginBottom: 16,
              }}>◈ INTERACTIONS</div>
              {[
                { icon: '🖱', text: 'Drag to orbit the camera around the object' },
                { icon: '🖱', text: 'Scroll wheel to zoom in / out' },
                { icon: '👆', text: 'Touch and drag on mobile' },
                { icon: '⬡', text: 'Use shape buttons to morph the geometry' },
                { icon: '◻', text: 'WIRE mode reveals mesh structure' },
              ].map(({ icon, text }, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, alignItems: 'flex-start',
                  marginBottom: 12,
                }}>
                  <span style={{ fontSize: '0.9rem' }}>{icon}</span>
                  <span style={{ fontSize: '0.84rem', color: 'rgba(210,230,230,0.55)', lineHeight: 1.7 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Tech story snippet */}
            <div className="glass" style={{
              padding: '24px 28px',
              borderColor: 'rgba(255,60,160,0.2)',
            }}>
              <p style={{
                fontFamily: 'JetBrains Mono', fontSize: '0.75rem',
                color: 'rgba(210,230,230,0.5)', lineHeight: 1.8,
                fontStyle: 'italic',
              }}>
                "Babylon.js is the engineer of this world — while Three.js 
                paints scenery, Babylon wires the machines. PBR materials 
                simulate real-world light bounce; particles breathe life 
                into empty space."
              </p>
            </div>

            <Link to="/about" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>
              MEET THE TEAM →
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
