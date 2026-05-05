import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
}
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

// Tech stack "characters" in story format
const cast = [
  {
    name: 'THREE.JS',
    role: 'The World Builder',
    color: '#00e5c8',
    icon: '⬡',
    story: `Three.js is the architect who builds worlds from nothing. 
    It speaks directly to WebGL — the GPU's language — and conjures geometry, 
    light, shadow, and motion. Without Three.js, this would just be a webpage. 
    With it, it's a universe.`,
    version: 'r160',
  },
  {
    name: 'SPLINE',
    role: 'The Art Director',
    color: '#7c5cfc',
    icon: '✦',
    story: `Spline is the artist who arrives with a sketchbook full of 3D dreams. 
    It designs interactive scenes visually — physics, animations, events — 
    then exports them as living, breathing WebGL scenes ready for the web. 
    No code required to create; pure craft.`,
    version: '3.0',
  },
  {
    name: 'BABYLON.JS',
    role: 'The Engineer',
    color: '#ff3ca0',
    icon: '◉',
    story: `Babylon.js is the engineer who builds the machines inside the world. 
    While Three.js paints scenery, Babylon wires circuits. PBR materials simulate 
    real photons; particle systems fill the air with life; physics engines make 
    objects obey gravity. Complex? Yes. Powerful? Absolutely.`,
    version: '6.x',
  },
  {
    name: 'REACT R3F',
    role: 'The Bridge',
    color: '#00e5c8',
    icon: '⚛',
    story: `React Three Fiber is the diplomat between two worlds. 
    It translates Three.js's C++-like imperative API into React's declarative 
    component model. A mesh becomes a <mesh>. A light becomes <pointLight>. 
    3D becomes as natural as writing HTML.`,
    version: '8.x',
  },
  {
    name: 'FRAMER MOTION',
    role: 'The Choreographer',
    color: '#7c5cfc',
    icon: '◌',
    story: `Framer Motion choreographs everything you see move in the 2D UI layer. 
    Page transitions, text reveals, card entrances — every fade, slide, and scale 
    is orchestrated with spring physics and bezier curves. 
    It makes the interface feel alive without touching a single keyframe.`,
    version: '10.x',
  },
  {
    name: 'VITE',
    role: 'The Speed Runner',
    color: '#ff3ca0',
    icon: '⚡',
    story: `Vite is the production-line manager who makes everything run fast. 
    Cold starts in milliseconds, hot module replacement in real time, 
    and an optimized production build at the end of the day. 
    Without Vite, we'd be waiting. With it, we're flying.`,
    version: '5.x',
  },
]

export default function About() {
  return (
    <div style={{
      minHeight: '100vh', padding: '120px 6vw 100px',
      position: 'relative', zIndex: 10,
      background: 'linear-gradient(180deg, rgba(3,5,8,0.95), rgba(3,5,8,1))',
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 400,
        background: 'radial-gradient(ellipse, rgba(124,92,252,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 80 }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}>THE STORY</p>
          <h1 style={{
            fontFamily: 'Orbitron', fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.05, marginBottom: 24,
          }}>
            Meet the<br />
            <span className="grad-text">Characters</span>
          </h1>
          <p style={{
            fontSize: '1rem', color: 'rgba(210,230,230,0.55)',
            maxWidth: 580, margin: '0 auto', lineHeight: 1.9,
          }}>
            Every great experience has a cast. Here's the technology stack 
            told as the story it really is — each tool playing its role in 
            building this dimensional portal.
          </p>
        </motion.div>

        {/* Cast grid */}
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
          }}
        >
          {cast.map(({ name, role, color, icon, story, version }, i) => (
            <motion.div
              key={name}
              variants={fadeUp}
              className="glass"
              whileHover={{ scale: 1.02, borderColor: color + '40' }}
              style={{
                padding: '32px 28px',
                transition: 'border-color 0.3s',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* BG icon */}
              <div style={{
                position: 'absolute', bottom: -10, right: -10,
                fontSize: '6rem', opacity: 0.04, color, fontFamily: 'Orbitron',
              }}>{icon}</div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <span style={{ fontSize: '2rem' }}>{icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'Orbitron', fontSize: '0.9rem', fontWeight: 700,
                    letterSpacing: '0.1em', color,
                  }}>{name}</div>
                  <div style={{
                    fontFamily: 'Orbitron', fontSize: '0.48rem',
                    letterSpacing: '0.3em', color: 'rgba(210,230,230,0.35)', marginTop: 3,
                  }}>{role}</div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <span style={{
                    fontFamily: 'JetBrains Mono', fontSize: '0.6rem',
                    background: color + '18',
                    border: `1px solid ${color}30`,
                    padding: '4px 10px', borderRadius: 20, color,
                  }}>{version}</span>
                </div>
              </div>

              <p style={{
                fontSize: '0.86rem', color: 'rgba(210,230,230,0.55)',
                lineHeight: 1.85,
              }}>{story}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* User journey section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginTop: 100, textAlign: 'center' }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}>THE JOURNEY</p>
          <h2 style={{
            fontFamily: 'Orbitron', fontWeight: 700,
            fontSize: 'clamp(1.6rem, 3vw, 2.8rem)',
            marginBottom: 60,
          }}>
            How You Experience This App
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { step: '01', title: 'You arrive',       desc: 'The loading screen pulses — 3D engines initializing. Progress climbs. Then: the hero canvas opens. A metallic sphere drifts in deep space, orbiting rings catching light.', side: 'left' },
              { step: '02', title: 'You explore',      desc: 'Navigate to Experience. The page breathes in — a gentle depth-blur transition, not a flash. A universe of floating geometry waits. Scroll down: the camera glides forward. Move your mouse: the world tilts.', side: 'right' },
              { step: '03', title: 'You experiment',   desc: 'Enter the Demo Lab. Babylon.js takes over — a different engine, heavier machinery. Drag to orbit the PBR sphere. Switch it to a cube. Toggle wireframe mode and see the mesh skeleton inside.', side: 'left' },
              { step: '04', title: 'You understand',   desc: 'Visit About — the story of the tools behind the curtain. Each technology gets a character profile. The engineering becomes narrative.', side: 'right' },
              { step: '05', title: 'You reach out',    desc: 'Contact form appears with a smooth entry. Type your message. Hit send — a confirmation floats in. The journey completes.', side: 'left' },
            ].map(({ step, title, desc, side }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 28,
                  textAlign: 'left',
                  padding: '28px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  flexDirection: side === 'right' ? 'row-reverse' : 'row',
                }}
              >
                <div style={{
                  fontFamily: 'Orbitron', fontWeight: 900,
                  fontSize: '2.5rem', color: 'rgba(0,229,200,0.15)',
                  flexShrink: 0, lineHeight: 1,
                }}>{step}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontFamily: 'Orbitron', fontWeight: 700,
                    fontSize: '1rem', letterSpacing: '0.1em',
                    color: '#00e5c8', marginBottom: 10,
                  }}>{title.toUpperCase()}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(210,230,230,0.55)', lineHeight: 1.85 }}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: 60 }}>
            <Link to="/contact" className="btn btn-primary">START THE JOURNEY →</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
