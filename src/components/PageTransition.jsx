import { motion } from 'framer-motion'

/**
 * PageTransition — wraps each page.
 * 
 * The transition feels like a gentle depth shift through space:
 *   - entering page comes from a slight Z-depth (scale 0.96 → 1) + fade
 *   - exiting page recedes away (scale 1 → 1.04) + fade
 * This creates a "zooming into the next scene" feel —
 * NOT a swipe or a boom, just a cinematic depth breath.
 */
const variants = {
  initial: {
    opacity: 0,
    scale: 0.97,
    filter: 'blur(4px)',
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    filter: 'blur(6px)',
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 1, 1],
    },
  },
}

export default function PageTransition({ children }) {
  return (
    <motion.div
      className="page-wrap"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
