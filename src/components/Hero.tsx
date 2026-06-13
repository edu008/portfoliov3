import { useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import DetectionFrame from './DetectionFrame'
import HeroBackground from './HeroBackground'
import NeuralField from './NeuralField'
import { Icon } from '../lib/icons'
import { useMotionPref } from '../lib/motion-context'
import { useTyping } from '../hooks/useTyping'
import { NAME, ROLE, TAGLINES, HERO_TEXT, SOCIALS } from '../data/content'
import { scrollToId } from '../lib/scroll'
import { EASE } from '../lib/anim'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}

export default function Hero() {
  const { reduced } = useMotionPref()
  const tagline = useTyping(TAGLINES, { enabled: !reduced })
  const ref = useRef<HTMLElement>(null)

  // Scroll-driven "dissolve" as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const vizOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const vizScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const vizY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -60])

  return (
    <section ref={ref} id="hero" className="relative min-h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { opacity: vizOpacity, scale: vizScale, y: vizY }}
      >
        <HeroBackground />
        <NeuralField />
        {/* melt the fold into the page background */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 z-10 max-w-2xl px-6 pb-16 sm:px-12 sm:pb-24"
        style={reduced ? undefined : { opacity: contentOpacity, y: contentY }}
      >
        <motion.div
          variants={reduced ? undefined : container}
          initial={reduced ? undefined : 'hidden'}
          animate={reduced ? undefined : 'show'}
        >
          <motion.div variants={reduced ? undefined : item}>
            <span className="liquid-glass font-mono-g inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/80">
              <span className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" />
              {ROLE}
            </span>
          </motion.div>

          <motion.h1 variants={reduced ? undefined : item} className="mt-6">
            <DetectionFrame label="ai_engineer" confidence={0.99} alwaysOn className="inline-block">
              <span className="block text-5xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {NAME}
              </span>
            </DetectionFrame>
          </motion.h1>

          <motion.div
            variants={reduced ? undefined : item}
            className="font-mono-g mt-4 flex h-7 items-center text-lg text-white/70 sm:text-xl"
          >
            <span>{tagline}</span>
            {!reduced && (
              <span className="caret ml-1 inline-block h-5 w-[2px] translate-y-[1px] bg-signal" />
            )}
          </motion.div>

          <motion.p
            variants={reduced ? undefined : item}
            className="mt-5 max-w-md text-sm leading-relaxed text-white/65 sm:text-base"
          >
            {HERO_TEXT}
          </motion.p>

          <motion.div
            variants={reduced ? undefined : item}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollToId('projects')}
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-white/90 sm:px-7 sm:text-base"
            >
              View projects
            </button>
            <button
              onClick={() => scrollToId('contact')}
              className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] sm:text-base"
            >
              Get in touch
            </button>
            <div className="ml-1 flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="liquid-glass rounded-full p-2.5 text-white/70 transition-colors hover:text-white"
                >
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about"
        style={reduced ? undefined : { opacity: contentOpacity }}
        className={`absolute bottom-8 right-8 z-10 text-white/40 transition-colors hover:text-white/70 ${
          reduced ? '' : 'float-y'
        }`}
      >
        <ChevronDown size={24} />
      </motion.button>
    </section>
  )
}
