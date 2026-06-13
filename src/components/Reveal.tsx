import { motion } from 'motion/react'
import { type ReactNode } from 'react'
import { useMotionPref } from '../lib/motion-context'
import { EASE } from '../lib/anim'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Fades + lifts content into view once. No-op under reduced motion. */
export default function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const { reduced } = useMotionPref()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
