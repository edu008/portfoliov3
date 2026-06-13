import { useEffect, useState } from 'react'
import { useMotionPref } from '../lib/motion-context'
import img01 from '../assets/hero/01.jpg'
import img02 from '../assets/hero/02.jpg'
import img03 from '../assets/hero/03.jpg'
import img04 from '../assets/hero/04.jpg'

const IMGS = [img01, img02, img03, img04]

/** All four AI visuals as a slow cross-fading, dimmed full-bleed backdrop. */
export default function HeroBackground() {
  const { reduced } = useMotionPref()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduced) return
    const t = window.setInterval(() => setI((v) => (v + 1) % IMGS.length), 6000)
    return () => window.clearInterval(t)
  }, [reduced])

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {IMGS.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt=""
          loading={idx === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out ${
            idx === i ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      {/* dim + tint so the network and text stay legible */}
      <div className="absolute inset-0 bg-ink/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />
    </div>
  )
}
