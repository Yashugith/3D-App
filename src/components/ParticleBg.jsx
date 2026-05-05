import { useEffect, useRef } from 'react'

/**
 * ParticleBg — a fixed full-screen canvas behind all content.
 * Renders ~800 tiny floating particles with gentle drift.
 * Extremely lightweight — one canvas, pure JS, no Three.js overhead.
 */
export default function ParticleBg() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let raf, W, H, particles = []

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }

    const makeParticle = () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 1.2 + 0.3,
      // colour: mostly cyan, some violet, occasional rose
      c:  ['rgba(0,229,200,', 'rgba(124,92,252,', 'rgba(255,60,160,'][Math.floor(Math.random() * 3)],
      a:  Math.random() * 0.5 + 0.1,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      pulse: Math.random() * Math.PI * 2,
    })

    resize()
    for (let i = 0; i < 800; i++) particles.push(makeParticle())
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      particles.forEach(p => {
        p.pulse += 0.012
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.pulse))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.c + alpha + ')'
        ctx.fill()

        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0
      })

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
