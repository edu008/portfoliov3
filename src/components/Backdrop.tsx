import { useEffect, useRef } from 'react'
import { useMotionPref } from '../lib/motion-context'

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/**
 * Living, near-black backdrop: drifting glow orbs, a faint grid, noise, scanlines,
 * a cursor-reactive spotlight + parallax, and a vignette. Pure CSS / rAF — no library.
 * All motion freezes under reduced-motion or on touch devices.
 */
export default function Backdrop() {
  const { reduced } = useMotionPref()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
        el.style.setProperty('--px', `${nx * 24}px`)
        el.style.setProperty('--py', `${ny * 24}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div ref={ref} aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* indigo orb, top-right — parallax wrapper + drift */}
      <div
        className="absolute -right-[12vw] -top-[14vw] h-[58vw] w-[58vw]"
        style={{ transform: 'translate(var(--px,0px), var(--py,0px))' }}
      >
        <div
          className={`h-full w-full rounded-full opacity-[0.34] blur-[120px] ${reduced ? '' : 'orb-a'}`}
          style={{ background: 'radial-gradient(circle at center, #1B2562 0%, transparent 70%)' }}
        />
      </div>

      {/* ember orb, bottom-left */}
      <div
        className="absolute -bottom-[16vw] -left-[12vw] h-[52vw] w-[52vw]"
        style={{ transform: 'translate(calc(var(--px,0px) * -1), calc(var(--py,0px) * -1))' }}
      >
        <div
          className={`h-full w-full rounded-full opacity-40 blur-[120px] ${reduced ? '' : 'orb-b'}`}
          style={{ background: 'radial-gradient(circle at center, #3A1410 0%, transparent 70%)' }}
        />
      </div>

      {/* faint 64px grid */}
      <div
        className={`absolute inset-0 opacity-[0.045] ${reduced ? '' : 'grid-pan'}`}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* noise grain */}
      <div
        className={`absolute inset-0 opacity-[0.05] ${reduced ? '' : 'anim-grain'}`}
        style={{ backgroundImage: NOISE }}
      />

      {/* scanlines */}
      <div className="scanlines absolute inset-0 opacity-70" />

      {/* cursor-reactive spotlight */}
      {!reduced && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(440px circle at var(--mx,50%) var(--my,28%), rgba(255,92,73,0.07), transparent 60%)',
          }}
        />
      )}

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(130% 120% at 50% -10%, transparent 55%, rgba(0,0,0,0.55) 100%)' }}
      />
    </div>
  )
}
