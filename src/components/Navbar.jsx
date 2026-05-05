import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const links = [
  { to: '/',           label: 'HOME'       },
  { to: '/experience', label: 'EXPERIENCE' },
  { to: '/lab',        label: 'DEMO LAB'   },
  { to: '/about',      label: 'ABOUT'      },
  { to: '/contact',    label: 'CONTACT'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [location])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2.9, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-[1000]"
      style={{
        padding: scrolled ? '14px 6vw' : '24px 6vw',
        background: scrolled ? 'rgba(3,5,8,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(100,220,200,0.1)' : '1px solid transparent',
        transition: 'all 0.4s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <div style={{
          fontFamily: 'Orbitron',
          fontWeight: 900,
          fontSize: '1.1rem',
          letterSpacing: '0.3em',
          color: '#00e5c8',
          textShadow: '0 0 20px rgba(0,229,200,0.5)',
        }}>
          NEXUS
        </div>
      </NavLink>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-10">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setOpen(o => !o)}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block',
            width: 22, height: 1,
            background: '#00e5c8',
            transition: 'transform 0.3s',
            transformOrigin: 'center',
            transform: open
              ? i === 0 ? 'rotate(45deg) translate(3px, 3px)'
              : i === 2 ? 'rotate(-45deg) translate(3px, -3px)'
              : 'scaleX(0)'
              : 'none',
          }} />
        ))}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 md:hidden"
            style={{
              background: 'rgba(3,5,8,0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(100,220,200,0.1)',
              padding: '24px 6vw',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
