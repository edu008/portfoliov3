import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import DetectionFrame from './DetectionFrame'
import { PROJECTS, type Project } from '../data/content'

function ProjectCard({ p, feature }: { p: Project; feature?: boolean }) {
  const [hover, setHover] = useState(false)
  return (
    <DetectionFrame
      label={p.tag}
      confidence={p.confidence}
      active={hover}
      className={`h-full ${feature ? 'md:col-span-2' : ''}`}
    >
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="liquid-glass group flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono-g text-[11px] tracking-wide text-signal">{p.tag}</span>
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} on GitHub`}
              className="text-white/40 transition-colors hover:text-white"
            >
              <ArrowUpRight size={16} />
            </a>
          ) : p.concept ? (
            <span className="font-mono-g rounded bg-white/5 px-1.5 py-0.5 text-[9px] uppercase tracking-widest text-white/40">
              concept
            </span>
          ) : (
            <span className="font-mono-g rounded bg-white/5 px-1.5 py-0.5 text-[9px] uppercase tracking-widest text-white/40">
              private
            </span>
          )}
        </div>

        <h3 className={`mt-3 font-medium text-white ${feature ? 'text-2xl' : 'text-lg'}`}>{p.title}</h3>
        <p className={`mt-2 leading-relaxed text-white/55 ${feature ? 'text-sm sm:max-w-2xl' : 'text-sm'}`}>
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
          {p.chips.map((c) => (
            <span
              key={c}
              className="font-mono-g rounded bg-white/5 px-2 py-1 text-[11px] text-white/50"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </DetectionFrame>
  )
}

export default function Projects() {
  const feature = PROJECTS.find((p) => p.size === 'feature')
  const rest = PROJECTS.filter((p) => p.size !== 'feature')

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-12 sm:py-32">
      <SectionHeading index="03" eyebrow="projects" title="Selected work" />
      <Reveal>
        <p className="mt-3 max-w-xl text-sm text-white/45">
          Production systems (some under NDA, names changed) and public experiments. Hover any
          card to run detection.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {feature && (
          <Reveal className="md:col-span-2">
            <ProjectCard p={feature} feature />
          </Reveal>
        )}
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
