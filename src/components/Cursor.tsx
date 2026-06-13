import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMotionPref } from '../lib/motion-context'

/**
 * Custom computer-vision reticle cursor. Idle = a thin ring + crosshair ticks;
 * over interactive elements it "locks" into detection corner brackets.
 * Only on fine pointers with motion enabled — otherwise the native cursor shows.
 */
export default function Cursor() {
  const { reduced } = useMotionPref()
  const [enabled, setEnabled] = useState(false)
  const [locked, setLocked] = useState(false)
  const [down, setDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 42, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 700, damping: 42, mass: 0.35 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || reduced) {
      setEnabled(false)
      document.documentElement.classList.remove('cursor-none')
      return
    }
    setEnabled(true)
    document.documentElement.classList.add('cursor-none')

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: MouseEvent) => {
      const t = e.target as Element | null
      setLocked(!!t?.closest('a, button, input, textarea, [data-cursor]'))
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('mouseover', over, true)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseover', over, true)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.classList.remove('cursor-none')
    }
  }, [reduced, x, y])

  if (!enabled) return null

  const size = locked ? 42 : 26

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="absolute"
        animate={{ width: size, height: size, opacity: down ? 0.6 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{ left: -size / 2, top: -size / 2 }}
      >
        {/* idle ring */}
        <motion.div
          className="absolute inset-0 rounded-full border border-signal/60"
          animate={{ opacity: locked ? 0 : 1, scale: locked ? 0.6 : 1 }}
          transition={{ duration: 0.18 }}
        />
        {/* lock brackets */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: locked ? 1 : 0 }}
          transition={{ duration: 0.18 }}
        >
          <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-signal" />
          <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-signal" />
          <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-signal" />
          <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-signal" />
        </motion.div>
        {/* center dot */}
        <span className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
      </motion.div>
    </motion.div>
  )
}
