import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// Lazy-load the heavy 3D scene
const HeroScene = lazy(() => import('../components/HeroScene'))

/** Stagger container for hero text */
const container = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
}
const item = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25,0.1,0.25,1] } }
}

/** Small floating stat badge */
function StatBadge({ value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="glass"
      style={{ padding: '14px 20px', textAlign: 'center', minWidth: 110 }}
    >
      <div style={{
        fontFamily: 'Orbitron', fontWeight: 700,
        fontSize: '1.4rem', letterSpacing: '0.05em',
        background: 'linear-gradient(135deg, #00e5c8, #7c5cfc)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
      }}>{value}</div>
      <div style={{
        fontFamily: 'Orbitron', fontSize: '0.45rem',
        letterSpacing: '0.25em', color: 'rgba(210,230,230,0.4)', marginTop: 4,
      }}>{label}</div>
    </motion.div>
  )
}

export default function Home() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      {/* ── 3D Background Scene ──────────────── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* ── Radial gradient vignette ──────────── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 2,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(3,5,8,0.7) 80%)',
        pointerEvents: 'none',
      }} />

      {/* ── Hero Content ─────────────────────── */}
      <div style={{
        position: 'relative', zIndex: 10,
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '0 6vw', textAlign: 'center',
        paddingTop: 80,
      }}>
        <motion.div variants={container} initial="initial" animate="animate">

          <motion.div variants={item} className="section-label" style={{ justifyContent: 'center' }}>
            IMMERSIVE 3D EXPERIENCE
          </motion.div>

          <motion.h1 variants={item} style={{
            fontFamily: 'Orbitron', fontWeight: 900,
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            lineHeight: 0.92, letterSpacing: '-0.01em',
            marginBottom: 28,
          }}>
            <span className="grad-text">NEXUS</span>
          </motion.h1>

          <motion.p variants={item} style={{
            fontFamily: 'Orbitron',
            fontSize: 'clamp(0.7rem, 2vw, 1rem)',
            letterSpacing: '0.25em',
            color: 'rgba(210,230,230,0.55)',
            marginBottom: 16,
          }}>
            BEYOND THE THIRD DIMENSION
          </motion.p>

          <motion.p variants={item} style={{
            fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
            color: 'rgba(210,230,230,0.6)',
            maxWidth: 520,
            margin: '0 auto 48px',
            lineHeight: 1.85,
          }}>
            A multi-scene 3D web experience built with Three.js, 
            Babylon.js &amp; React — where every page is a world.
          </motion.p>

          <motion.div variants={item} style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/experience" className="btn btn-primary">
              ENTER EXPERIENCE ›
            </Link>
            <Link to="/lab" className="btn btn-ghost">
              DEMO LAB
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          style={{
            display: 'flex', gap: 16, flexWrap: 'wrap',
            justifyContent: 'center', marginTop: 80,
          }}
        >
          <StatBadge value="3"      label="3D ENGINES"   delay={1.1} />
          <StatBadge value="5"      label="PAGES"        delay={1.2} />
          <StatBadge value="60fps"  label="TARGET"       delay={1.3} />
          <StatBadge value="∞"      label="EXPERIENCE"   delay={1.4} />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          style={{
            position: 'absolute', bottom: 40, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}
        >
          <span style={{
            fontFamily: 'Orbitron', fontSize: '0.5rem',
            letterSpacing: '0.35em', color: 'rgba(210,230,230,0.35)',
          }}>SCROLL</span>
          <div style={{
            width: 1, height: 44,
            background: 'linear-gradient(to bottom, #00e5c8, transparent)',
            animation: 'float 2s ease-in-out infinite',
          }} />
        </motion.div>
      </div>

      {/* ── Features section below the fold ─── */}
      <div style={{
        position: 'relative', zIndex: 10,
        padding: '120px 6vw',
        background: 'linear-gradient(to bottom, transparent, rgba(3,5,8,0.95))',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
          maxWidth: 1100, margin: '0 auto',
        }}>
          {[
            { icon: '⬡', label: 'THREE.JS', desc: 'The rendering heart — paints every polygon, light, and shadow in the 3D world.', color: '#00e5c8' },
            { icon: '✦', label: 'SPLINE',   desc: 'The art director — brings hand-crafted 3D scenes to the hero with physics and events.', color: '#7c5cfc' },
            { icon: '◉', label: 'BABYLON',  desc: 'The engineer — PBR materials, particle systems, and full scene interaction.', color: '#ff3ca0' },
            { icon: '⚛', label: 'REACT R3F',desc: 'The bridge — brings Three.js into React components, making 3D as easy as JSX.', color: '#00e5c8' },
          ].map(({ icon, label, desc, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass"
              style={{ padding: '32px 28px', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{
                position: 'absolute', top: -20, right: -20,
                fontSize: '5rem', opacity: 0.04, color,
                fontFamily: 'Orbitron',
              }}>{icon}</div>
              <div style={{ fontSize: '1.8rem', marginBottom: 16 }}>{icon}</div>
              <div style={{
                fontFamily: 'Orbitron', fontSize: '0.75rem',
                letterSpacing: '0.2em', color, marginBottom: 12,
              }}>{label}</div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(210,230,230,0.55)', lineHeight: 1.8 }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
