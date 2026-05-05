import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Loader — shown for ~2.8s on first visit.
 * Displays logo + animated progress bar + status text.
 */
export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [status,   setStatus]   = useState('INITIALIZING ENGINE')

  const steps = [
    [30,  800,  'LOADING 3D ASSETS'],
    [65,  1600, 'BUILDING SCENE GRAPH'],
    [90,  2200, 'CALIBRATING RENDERER'],
    [100, 2600, 'LAUNCHING NEXUS'],
  ]

  useEffect(() => {
    steps.forEach(([val, delay, label]) => {
      setTimeout(() => {
        setProgress(val)
        setStatus(label)
      }, delay)
    })
  }, [])

  return (
    <motion.div
      id="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[99997] flex flex-col items-center justify-center gap-8"
      style={{ background: '#030508' }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <div
          className="grad-text"
          style={{
            fontFamily: 'Orbitron',
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 900,
            letterSpacing: '0.3em',
          }}
        >
          NEXUS
        </div>
        <div style={{
          fontFamily: 'Orbitron',
          fontSize: '0.55rem',
          letterSpacing: '0.5em',
          color: 'rgba(210,230,230,0.4)',
          marginTop: 8,
        }}>
          3D DIMENSION PORTAL
        </div>
      </motion.div>

      {/* Progress bar */}
      <div style={{ width: 'min(360px, 80vw)' }}>
        <div style={{
          height: 1,
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 2,
          overflow: 'hidden',
        }}>
          <motion.div
            animate={{ width: progress + '%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00e5c8, #7c5cfc)',
              boxShadow: '0 0 12px #00e5c8',
            }}
          />
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 12,
          fontFamily: 'Orbitron',
          fontSize: '0.5rem',
          letterSpacing: '0.25em',
          color: 'rgba(210,230,230,0.35)',
        }}>
          <span>{status}</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Corner decorations */}
      {[
        'top-6 left-6 border-t border-l',
        'top-6 right-6 border-t border-r',
        'bottom-6 left-6 border-b border-l',
        'bottom-6 right-6 border-b border-r',
      ].map((cls, i) => (
        <div
          key={i}
          className={`absolute w-10 h-10 ${cls}`}
          style={{ borderColor: 'rgba(0,229,200,0.3)' }}
        />
      ))}
    </motion.div>
  )
}
