import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUp,
  Check,
  Copy,
  CornerDownLeft,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Search,
  Sparkles,
  Twitter,
  type LucideProps,
} from 'lucide-react'
import { useMotionPref } from '../lib/motion-context'
import { scrollToId } from '../lib/scroll'
import { EMAIL, SOCIALS } from '../data/content'
import { EASE } from '../lib/anim'

interface Action {
  id: string
  label: string
  hint?: string
  icon: ComponentType<LucideProps>
  run: () => void
}

const socialIcon = (label: string): ComponentType<LucideProps> =>
  label === 'GitHub' ? Github : label === 'LinkedIn' ? Linkedin : label === 'X' ? Twitter : Instagram

function fuzzy(q: string, text: string) {
  if (!q) return true
  const a = q.toLowerCase()
  const b = text.toLowerCase()
  let i = 0
  for (const ch of b) {
    if (ch === a[i]) i++
    if (i === a.length) return true
  }
  return false
}

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { reduced, toggle } = useMotionPref()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions: Action[] = useMemo(() => {
    const nav: Action[] = [
      { id: 'top', label: 'Go to top', icon: ArrowUp, run: () => { onClose(); scrollToId('hero') } },
      { id: 'about', label: 'Jump to About', icon: Search, run: () => { onClose(); scrollToId('about') } },
      { id: 'skills', label: 'Jump to Skills', icon: Search, run: () => { onClose(); scrollToId('skills') } },
      { id: 'projects', label: 'Jump to Projects', icon: Search, run: () => { onClose(); scrollToId('projects') } },
      { id: 'contact', label: 'Jump to Contact', icon: Search, run: () => { onClose(); scrollToId('contact') } },
    ]
    const social: Action[] = SOCIALS.map((s) => ({
      id: 'soc-' + s.label,
      label: `Open ${s.label}`,
      hint: 'external',
      icon: socialIcon(s.label),
      run: () => window.open(s.url, '_blank', 'noopener'),
    }))
    const util: Action[] = [
      {
        id: 'copy',
        label: 'Copy email address',
        hint: EMAIL,
        icon: copied ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          } catch {
            /* clipboard blocked — ignore */
          }
        },
      },
      {
        id: 'mail',
        label: 'Send an email',
        icon: Mail,
        run: () => {
          onClose()
          window.location.href = `mailto:${EMAIL}`
        },
      },
      { id: 'motion', label: reduced ? 'Enable animations' : 'Reduce motion', icon: Sparkles, run: () => toggle() },
    ]
    return [...nav, ...social, ...util]
  }, [reduced, toggle, onClose, copied])

  const filtered = useMemo(() => actions.filter((a) => fuzzy(q, a.label)), [q, actions])

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    const t = setTimeout(() => inputRef.current?.focus(), 10)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => setSel(0), [q])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => Math.min(filtered.length - 1, s + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => Math.max(0, s - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[sel]?.run()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      e.preventDefault()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[18vh]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={onClose}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="liquid-glass relative w-full max-w-lg overflow-hidden rounded-2xl"
            initial={reduced ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search size={16} className="shrink-0 text-white/40" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                role="combobox"
                aria-expanded
                aria-controls="cmd-list"
                aria-activedescendant={`cmd-opt-${sel}`}
                placeholder="Type a command…"
                className="font-mono-g w-full bg-transparent py-4 text-sm text-white placeholder-white/35 outline-none"
              />
              <kbd className="font-mono-g shrink-0 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-white/40">
                esc
              </kbd>
            </div>
            <ul id="cmd-list" role="listbox" className="max-h-[320px] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-white/40">No matches</li>
              )}
              {filtered.map((a, i) => {
                const I = a.icon
                const on = i === sel
                return (
                  <li
                    key={a.id}
                    id={`cmd-opt-${i}`}
                    role="option"
                    aria-selected={on}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => a.run()}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                      on ? 'bg-white/10 text-white' : 'text-white/70'
                    }`}
                  >
                    <I size={15} className={on ? 'text-signal' : 'text-white/40'} />
                    <span className="flex-1 truncate">{a.label}</span>
                    {a.hint && <span className="font-mono-g truncate text-[10px] text-white/30">{a.hint}</span>}
                    {on && <CornerDownLeft size={13} className="shrink-0 text-white/40" />}
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
