import React, { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

// Components
import Cursor        from './components/Cursor'
import Loader        from './components/Loader'
import Navbar        from './components/Navbar'
import PageTransition from './components/PageTransition'
import ParticleBg   from './components/ParticleBg'

// Pages
import Home       from './pages/Home'
import Experience from './pages/Experience'
import DemoLab    from './pages/DemoLab'
import About      from './pages/About'
import Contact    from './pages/Contact'

export default function App() {
  const location = useLocation()
  const [loaded, setLoaded] = useState(false)

  // Dismiss loader after 2.8s
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {/* Scanline overlay */}
      <div id="scanlines" />

      {/* Custom cursor */}
      <Cursor />

      {/* Loading splash */}
      {!loaded && <Loader />}

      {/* Ambient background particles (canvas, sits behind everything) */}
      <ParticleBg />

      {/* Top navigation */}
      <Navbar />

      {/* Animated page routes */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"          element={<PageTransition><Home /></PageTransition>} />
          <Route path="/experience" element={<PageTransition><Experience /></PageTransition>} />
          <Route path="/lab"       element={<PageTransition><DemoLab /></PageTransition>} />
          <Route path="/about"     element={<PageTransition><About /></PageTransition>} />
          <Route path="/contact"   element={<PageTransition><Contact /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
