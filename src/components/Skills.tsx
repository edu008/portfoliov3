import { useState } from 'react'
import { motion } from 'motion/react'
import SectionHeading from './SectionHeading'
import { Icon } from '../lib/icons'
import { useMotionPref } from '../lib/motion-context'
import { SKILL_CATEGORIES } from '../data/content'

export default function Skills() {
  const { reduced } = useMotionPref()
  const [tab, setTab] = useState(0)
  const cat = SKILL_CATEGORIES[tab]

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:px-12 sm:py-32">
      <SectionHeading index="02" eyebrow="skills" title="The stack I build with" />

      {/* segmented control */}
      <div className="mt-8">
        <div className="liquid-glass inline-flex flex-wrap gap-1 rounded-xl p-1.5">
          {SKILL_CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setTab(i)}
              className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                i === tab ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* skill tiles — re-stagger on tab change via keyed remount */}
      <motion.div
        key={cat.id}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {cat.skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.04 }}
            className="liquid-glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/80 transition-transform hover:-translate-y-0.5 hover:text-white"
          >
            {s.skillicon ? (
              <img
                src={`https://skillicons.dev/icons?i=${s.skillicon}`}
                alt=""
                width={28}
                height={28}
                loading="lazy"
                className="h-7 w-7 shrink-0"
              />
            ) : (
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/[0.06] text-signal">
                <Icon name={s.lucide ?? 'Boxes'} size={16} />
              </span>
            )}
            <span className="truncate">{s.name}</span>
            <span className="font-mono-g ml-auto shrink-0 text-[10px] text-white/40">
              {s.confidence.toFixed(2)}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
