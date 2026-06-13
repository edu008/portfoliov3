import { useRef } from 'react'
import { useInView } from 'motion/react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import DetectionFrame from './DetectionFrame'
import { Icon } from '../lib/icons'
import portrait from '../assets/eduan.jpg'
import { ABOUT_HEADING, ABOUT_BIO, FACTS, HOBBIES } from '../data/content'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-12 sm:py-32">
      <SectionHeading index="01" eyebrow="about" title={ABOUT_HEADING} />

      <div className="mt-10 grid gap-8 md:grid-cols-5 md:items-start">
        {/* portrait — the on-brand payoff: a CV engineer's own face, detected */}
        <Reveal className="md:col-span-2">
          <div ref={ref}>
            <DetectionFrame label="person" confidence={0.99} active={inView}>
              <div className="liquid-glass rounded-2xl p-2">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={portrait}
                    alt="Portrait of Eduan Roci"
                    className="aspect-square w-full object-cover brightness-95 contrast-[1.05] grayscale transition-[filter] duration-500 hover:grayscale-0"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30 mix-blend-color"
                    style={{ background: 'linear-gradient(135deg, #1B2562 0%, transparent 50%, #FF5C49 100%)' }}
                  />
                </div>
              </div>
            </DetectionFrame>
          </div>
        </Reveal>

        {/* bio + facts */}
        <div className="md:col-span-3">
          <Reveal delay={0.1}>
            <div className="space-y-4 text-sm leading-relaxed text-white/60 sm:text-base">
              {ABOUT_BIO.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 grid gap-x-6 sm:grid-cols-2">
              {FACTS.map((f) => (
                <div key={f.label} className="flex items-center gap-3 py-2 text-sm text-white/80">
                  <Icon name={f.icon} size={16} className="shrink-0 text-signal/80" />
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-2.5">
          {HOBBIES.map((h) => (
            <span
              key={h.label}
              className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/70"
            >
              <Icon name={h.icon} size={14} className="text-signal/80" />
              {h.label}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
