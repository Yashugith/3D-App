import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Contact() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [sent,    setSent]    = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate async send
    setTimeout(() => setSent(true), 600)
  }

  const inputStyle = (name) => ({
    width: '100%',
    background: focused === name ? 'rgba(0,229,200,0.04)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === name ? 'rgba(0,229,200,0.4)' : 'rgba(100,220,200,0.12)'}`,
    borderRadius: 8,
    padding: '14px 18px',
    color: '#e8f2f0',
    fontFamily: 'Syne',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.3s',
    resize: 'vertical',
  })

  const labelStyle = {
    fontFamily: 'Orbitron',
    fontSize: '0.5rem',
    letterSpacing: '0.3em',
    color: 'rgba(210,230,230,0.45)',
    marginBottom: 8,
    display: 'block',
  }

  return (
    <div style={{
      minHeight: '100vh', padding: '120px 6vw 100px',
      position: 'relative', zIndex: 10,
      background: 'linear-gradient(180deg, rgba(3,5,8,0.97), rgba(6,4,15,1))',
      display: 'flex', alignItems: 'center',
    }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 300,
        background: 'radial-gradient(ellipse, rgba(0,229,200,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 700, margin: '0 auto', width: '100%' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">TRANSMISSION</p>
          <h1 style={{
            fontFamily: 'Orbitron', fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.05, marginBottom: 16,
          }}>
            Open a<br />
            <span className="grad-cyan">Channel</span>
          </h1>
          <p style={{
            fontSize: '1rem', color: 'rgba(210,230,230,0.5)',
            marginBottom: 52, lineHeight: 1.85,
          }}>
            Send a message through the dimensional relay. 
            All transmissions are received and answered.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              transition={{ duration: 0.5, delay: 0.15 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <label htmlFor="name" style={labelStyle}>YOUR NAME</label>
                  <input
                    id="name" name="name" type="text"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Enter your name"
                    style={{ ...inputStyle('name'), placeholderColor: 'red' }}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" style={labelStyle}>EMAIL ADDRESS</label>
                  <input
                    id="email" name="email" type="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    placeholder="your@email.com"
                    style={inputStyle('email')}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" style={labelStyle}>MESSAGE</label>
                <textarea
                  id="message" name="message"
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  placeholder="Your message here..."
                  rows={6}
                  style={inputStyle('message')}
                  required
                />
              </div>

              {/* Character counter */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span style={{
                  fontFamily: 'JetBrains Mono', fontSize: '0.65rem',
                  color: 'rgba(210,230,230,0.3)',
                }}>
                  {form.message.length} / 1000 chars
                </span>
                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  TRANSMIT ›
                </motion.button>
              </div>

              {/* Contact info row */}
              <div style={{
                display: 'flex', gap: 24, flexWrap: 'wrap',
                paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.05)',
              }}>
                {[
                  { label: 'GITHUB',   val: 'github.com/nexus' },
                  { label: 'TWITTER',  val: '@nexus3d' },
                  { label: 'EMAIL',    val: 'hello@nexus.dev' },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <div style={{
                      fontFamily: 'Orbitron', fontSize: '0.45rem',
                      letterSpacing: '0.3em', color: 'rgba(210,230,230,0.3)', marginBottom: 4,
                    }}>{label}</div>
                    <div style={{
                      fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: '#00e5c8',
                    }}>{val}</div>
                  </div>
                ))}
              </div>
            </motion.form>

          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
              className="glass"
              style={{
                padding: '60px 48px', textAlign: 'center',
                borderColor: 'rgba(0,229,200,0.3)',
                boxShadow: '0 0 60px rgba(0,229,200,0.08)',
              }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                style={{ fontSize: '3rem', marginBottom: 24 }}
              >
                ✦
              </motion.div>
              <h2 style={{
                fontFamily: 'Orbitron', fontWeight: 700, fontSize: '1.4rem',
                color: '#00e5c8', marginBottom: 16,
              }}>
                TRANSMISSION RECEIVED
              </h2>
              <p style={{
                fontSize: '0.95rem', color: 'rgba(210,230,230,0.55)',
                lineHeight: 1.8, marginBottom: 36, maxWidth: 380, margin: '0 auto 36px',
              }}>
                Your message has passed through the dimensional relay.
                We'll respond across the channel shortly.
              </p>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}
                  className="btn btn-ghost"
                >
                  NEW MESSAGE
                </button>
                <Link to="/" className="btn btn-primary">BACK TO HOME</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
