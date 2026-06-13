import { useEffect, useRef } from 'react'
import { useMotionPref } from '../lib/motion-context'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  ph: number
}

const MAX = 132 // max connection distance (px)
const INF = 210 // cursor influence radius (px)

/**
 * Interactive "deep network": drifting nodes connected to their neighbours.
 * Near the cursor, nodes and edges ignite in Signal-Red and lines reach toward
 * the pointer. Canvas + rAF for 60fps. Renders one static frame under reduced motion.
 */
export default function NeuralField() {
  const { reduced } = useMotionPref()
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let raf = 0
    let t = 0
    const mouse = { x: -9999, y: -9999, active: false }

    const seed = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(120, Math.max(46, (w * h) / 15000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.5 + 1,
        ph: Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      if (!reduced) {
        for (const n of nodes) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > w) n.vx *= -1
          if (n.y < 0 || n.y > h) n.vy *= -1
        }
      }

      // edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > MAX * MAX) continue
          const d = Math.sqrt(d2)
          let alpha = (1 - d / MAX) * 0.16
          let lit = false
          if (mouse.active) {
            const md = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y)
            if (md < INF) {
              const k = 1 - md / INF
              alpha += k * 0.55
              lit = k > 0.12
            }
          }
          ctx.strokeStyle = lit ? `rgba(255,92,73,${alpha})` : `rgba(168,188,255,${alpha})`
          ctx.lineWidth = lit ? 1 : 0.6
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // nodes
      for (const n of nodes) {
        const tw = reduced ? 0.6 : 0.55 + 0.45 * Math.sin(t * 1.4 + n.ph)
        let near = 0
        if (mouse.active) {
          const md = Math.hypot(n.x - mouse.x, n.y - mouse.y)
          if (md < INF) near = 1 - md / INF
        }
        if (near > 0.02) {
          const R = n.r + near * 2.6
          ctx.beginPath()
          ctx.fillStyle = `rgba(255,92,73,${0.1 * near})`
          ctx.arc(n.x, n.y, R * 4.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.beginPath()
          ctx.fillStyle = `rgba(255,120,92,${0.55 + 0.45 * near})`
          ctx.arc(n.x, n.y, R, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = `rgba(255,92,73,${near * 0.45})`
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(n.x, n.y)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.fillStyle = `rgba(190,205,255,${0.22 + 0.32 * tw})`
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (mouse.active) {
        ctx.beginPath()
        ctx.fillStyle = 'rgba(255,92,73,0.9)'
        ctx.arc(mouse.x, mouse.y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      t += 0.016
      draw()
      raf = requestAnimationFrame(loop)
    }

    seed()
    if (reduced) {
      draw()
    } else {
      raf = requestAnimationFrame(loop)
    }

    const onResize = () => {
      seed()
      if (reduced) draw()
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      mouse.x = x
      mouse.y = y
      mouse.active = x >= 0 && y >= 0 && x <= w && y <= h
    }
    const onLeave = () => {
      mouse.active = false
    }

    window.addEventListener('resize', onResize)
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('blur', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('blur', onLeave)
    }
  }, [reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
