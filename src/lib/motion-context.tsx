import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

interface MotionState {
  /** true = motion should be suppressed (OS preference or user toggle) */
  reduced: boolean
  toggle: () => void
}

const MotionCtx = createContext<MotionState>({ reduced: false, toggle: () => {} })

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [userOverride, setUserOverride] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      if (!userOverride) setReduced(mq.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [userOverride])

  const toggle = () => {
    setUserOverride(true)
    setReduced((r) => !r)
  }

  return <MotionCtx.Provider value={{ reduced, toggle }}>{children}</MotionCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useMotionPref = () => useContext(MotionCtx)
