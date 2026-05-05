import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ExperienceScene = lazy(() => import('../components/ExperienceScene'))

const reveals = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.25,0.1,0.25,1] },
}

function InfoCard({ title, value, sub }) {
  return (
    <div className="glass" style={{ padding: '20px 24px' }}>
      <div style={{
        fontFamily: 'Orbitron', fontSize: '0.5rem',
        letterSpacing: '0.3em', color: 'rgba(210,230,230,0.4)', marginBottom: 8,
      }}>{title}</div>
      <div style={{
        fontFamily: 'Orbitron', fontSize: '1.4rem', fontWeight: 700,
        background: 'linear-gradient(135deg, #00e5c8, #7c5cfc)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>{value}</div>
      {sub && <div style={{ fontSize: '0.78rem', color: 'rgba(210,230,230,0.4)', marginTop: 4 }}>{sub}</div>}
    </div>
  )
}

export default function Experience() {
  return (
    <div style={{ minHeight: '300vh', position: 'relative' }}>

      {/* ── Fixed 3D canvas (scroll-reactive) ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <Suspense fallback={null}>
          <ExperienceScene />
        </Suspense>
      </div>

      {/* Vignette */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 2,
        background: 'radial-gradient(ellipse at center, transparent 20%, rgba(3,5,8,0.65) 80%)',
        pointerEvents: 'none',
      }} />

      {/* ── Scroll content ─────────────────── */}
      <div style={{ position: 'relative', zIndex: 10 }}>

        {/* Panel 1 — intro */}
        <div style={{
          minHeight: '100vh', display: 'flex',
          alignItems: 'center', padding: '120px 6vw 60px',
        }}>
          <motion.div {...reveals} style={{ maxWidth: 560 }}>
            <p className="section-label">THREE.JS ENGINE</p>
            <h1 style={{
              fontFamily: 'Orbitron', fontWeight: 900,
              fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
              lineHeight: 1.05, marginBottom: 24,
            }}>
              Interactive<br />
              <span className="grad-cyan">3D Universe</span>
            </h1>
            <p style={{
              fontSize: '1rem', color: 'rgba(210,230,230,0.6)',
              lineHeight: 1.9, marginBottom: 36,
            }}>
              Scroll down to move the camera through a field of geometry.
              Each object floats, rotates, and responds to your mouse — 
              creating a living, breathing 3D environment.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <InfoCard title="RENDER ENGINE" value="R3F" sub="React Three Fiber" />
              <InfoCard title="OBJECTS"       value="6+"  sub="Interactive meshes" />
            </div>
          </motion.div>
        </div>

        {/* Panel 2 — scroll deeper */}
        <div style={{
          minHeight: '100vh', display: 'flex',
          alignItems: 'center', padding: '60px 6vw',
          justifyContent: 'flex-end',
        }}>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: 480, textAlign: 'right' }}
          >
            <p className="section-label" style={{ justifyContent: 'flex-end' }}>
              SCROLL DEPTH
            </p>
            <h2 style={{
              fontFamily: 'Orbitron', fontWeight: 700,
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              marginBottom: 20,
            }}>
              Camera Follows<br />
              <span style={{ color: '#7c5cfc' }}>Your Journey</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'rgba(210,230,230,0.55)', lineHeight: 1.85 }}>
              As you scroll, the Three.js camera glides forward through space.
              The further you go, the deeper you travel into the scene.
              Move your mouse to tilt the entire world.
            </p>
          </motion.div>
        </div>

        {/* Panel 3 — features */}
        <div style={{ minHeight: '100vh', padding: '60px 6vw 120px' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: 800, margin: '0 auto' }}
          >
            <p className="section-label" style={{ justifyContent: 'center' }}>FEATURES</p>
            <h2 style={{
              fontFamily: 'Orbitron', fontWeight: 700,
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              textAlign: 'center', marginBottom: 48,
            }}>
              What Powers This Scene
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 20,
            }}>
              {[
                { label: 'SCROLL CAMERA',   desc: 'Camera Z-position tied to window.scrollY' },
                { label: 'MOUSE PARALLAX',  desc: 'Scene tilts with cursor position via lerp' },
                { label: 'FLOAT ANIMATION', desc: 'R3F Float component with sinusoidal drift' },
                { label: 'DYNAMIC LIGHTS',  desc: '3 point lights orbiting the scene' },
                { label: 'WIREFRAME MESH',  desc: 'Transparent wire overlay on each object' },
                { label: 'STARFIELD',       desc: '3000 background stars via @react-three/drei' },
              ].map(({ label, desc }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass"
                  style={{ padding: '22px 20px' }}
                >
                  <div style={{
                    fontFamily: 'Orbitron', fontSize: '0.55rem',
                    letterSpacing: '0.2em', color: '#00e5c8', marginBottom: 10,
                  }}>◈ {label}</div>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(210,230,230,0.5)', lineHeight: 1.7 }}>{desc}</p>
                </motion.div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 60 }}>
              <Link to="/lab" className="btn btn-primary">VISIT DEMO LAB →</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
