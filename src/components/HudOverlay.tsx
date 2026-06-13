import { useScrollProgress } from '../hooks/useScrollProgress'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { SECTIONS } from '../data/content'

/**
 * Fixed "inference HUD": a top scroll-progress bar plus mono telemetry readouts
 * in the bottom corners, reinforcing the live-model feel. Hidden on small screens.
 */
export default function HudOverlay() {
  const progress = useScrollProgress()
  const active = useScrollSpy(SECTIONS)
  const pct = Math.round(progress * 100)

  return (
    <>
      {/* top inference progress bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent">
        <div
          className="h-full bg-signal/80 shadow-[0_0_8px_rgba(255,92,73,0.6)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* bottom-left readout */}
      <div className="font-mono-g pointer-events-none fixed bottom-5 left-5 z-30 hidden select-none text-[10px] uppercase tracking-widest text-white/35 sm:block">
        <div className="text-white/45">◢ sys.portfolio</div>
        <div>
          scroll <span className="text-signal/80">{String(pct).padStart(3, '0')}</span>
          <span className="text-white/25"> / 100</span>
        </div>
        <div>
          sec <span className="text-white/60">{active || 'hero'}</span>
        </div>
      </div>

      {/* bottom-right readout */}
      <div className="font-mono-g pointer-events-none fixed bottom-5 right-5 z-30 hidden select-none text-right text-[10px] uppercase tracking-widest text-white/35 sm:block">
        <div className="flex items-center justify-end gap-1.5">
          <span className="hud-blink inline-block h-1.5 w-1.5 rounded-full bg-signal" />
          <span className="text-white/60">live</span>
        </div>
        <div>model · roci</div>
        <div className="text-white/25">bern · ch</div>
      </div>
    </>
  )
}
