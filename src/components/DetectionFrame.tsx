import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useMotionPref } from '../lib/motion-context'

interface DetectionFrameProps {
  label: string
  confidence: number
  /** External activation (e.g. hover state or in-view). Ignored when alwaysOn. */
  active?: boolean
  /** Auto-activate after `activateDelay` and stay locked. */
  alwaysOn?: boolean
  activateDelay?: number
  scanOnActivate?: boolean
  labelPosition?: 'tl' | 'tr'
  className?: string
  children: ReactNode
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * The signature motif: an element gets "detected" like a YOLO inference overlay.
 * A scan line sweeps top→bottom, then corner brackets snap in with a mono label
 * whose confidence counts up. Brackets never block clicks. Instant under reduced motion.
 */
export default function DetectionFrame({
  label,
  confidence,
  active = false,
  alwaysOn = false,
  activateDelay = 800,
  scanOnActivate = true,
  labelPosition = 'tl',
  className = '',
  children,
}: DetectionFrameProps) {
  const { reduced } = useMotionPref()
  const [autoActive, setAutoActive] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [locked, setLocked] = useState(false)
  const [disp, setDisp] = useState(0)
  const rafRef = useRef(0)

  // Auto-activation for alwaysOn elements (e.g. the hero name).
  useEffect(() => {
    if (!alwaysOn) return
    const t = window.setTimeout(() => setAutoActive(true), reduced ? 0 : activateDelay)
    return () => window.clearTimeout(t)
  }, [alwaysOn, activateDelay, reduced])

  const isActive = alwaysOn ? autoActive : active

  // Scan → lock sequence.
  useEffect(() => {
    if (!isActive) {
      setScanning(false)
      setLocked(false)
      return
    }
    if (reduced || !scanOnActivate) {
      setLocked(true)
      return
    }
    setScanning(true)
    const t = window.setTimeout(() => {
      setScanning(false)
      setLocked(true)
    }, 450)
    return () => window.clearTimeout(t)
  }, [isActive, reduced, scanOnActivate])

  // Confidence count-up while locked.
  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    if (!locked) {
      setDisp(0)
      return
    }
    if (reduced) {
      setDisp(confidence)
      return
    }
    const start = performance.now()
    const dur = 520
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur)
      setDisp(confidence * easeOutCubic(t))
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [locked, reduced, confidence])

  const labelSide = labelPosition === 'tr' ? 'right-0' : 'left-0'

  return (
    <div className={`relative ${className}`}>
      {children}

      {/* scan sweep */}
      <AnimatePresence>
        {scanning && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 z-20 h-[2px] bg-signal"
            style={{ boxShadow: '0 0 12px 1px rgba(255,92,73,0.7)' }}
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: ['0%', '100%'], opacity: [0, 0.9, 0.9, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'linear' }}
          />
        )}
      </AnimatePresence>

      {/* corner brackets + label */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-1 z-20"
        initial={false}
        animate={{ opacity: locked ? 1 : 0, scale: locked ? 1 : 1.05 }}
        transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
      >
        <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l-[1.5px] border-t-[1.5px] border-signal" />
        <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r-[1.5px] border-t-[1.5px] border-signal" />
        <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-signal" />
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-signal" />
        <span
          className={`font-mono-g absolute -top-[19px] ${labelSide} whitespace-nowrap rounded bg-black/65 px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-signal`}
        >
          {label} {disp.toFixed(2)}
        </span>
      </motion.div>
    </div>
  )
}
