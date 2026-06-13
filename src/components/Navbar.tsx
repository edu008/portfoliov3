import { useState } from 'react'
import { Menu, Scan, X } from 'lucide-react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { NAME, SECTIONS } from '../data/content'
import { scrollToId } from '../lib/scroll'

const NAV = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const active = useScrollSpy(SECTIONS)
  const [open, setOpen] = useState(false)
  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 sm:px-8">
      <button
        onClick={() => go('hero')}
        className="flex items-center gap-2 text-base font-medium text-white"
      >
        <Scan size={20} strokeWidth={1.5} className="text-signal" />
        <span>{NAME}</span>
      </button>

      {/* center nav pill */}
      <nav className="liquid-glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-xl px-2 py-2 md:flex">
        {NAV.map((n) => {
          const on = active === n.id
          return (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                on ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {n.label}
            </button>
          )
        })}
      </nav>

      {/* right cluster */}
      <div className="hidden items-center gap-3 md:flex">
        <button
          onClick={onOpenPalette}
          aria-label="Open command palette"
          className="liquid-glass font-mono-g rounded-md px-2.5 py-2 text-[11px] tracking-wide text-white/55 transition-colors hover:text-white"
        >
          ⌘K
        </button>
        <button
          onClick={() => go('contact')}
          className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white/90"
        >
          Get in touch
        </button>
      </div>

      {/* mobile toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="liquid-glass rounded-lg p-2 text-white md:hidden"
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* mobile menu */}
      {open && (
        <div className="liquid-glass absolute left-4 right-4 top-[72px] z-30 flex flex-col gap-1 rounded-2xl p-4 md:hidden">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="rounded-lg px-3 py-2.5 text-left text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {n.label}
            </button>
          ))}
          <div className="mt-2 flex gap-2 border-t border-white/10 pt-3">
            <button
              onClick={() => go('contact')}
              className="flex-1 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-black"
            >
              Get in touch
            </button>
            <button
              onClick={() => {
                setOpen(false)
                onOpenPalette()
              }}
              className="liquid-glass font-mono-g rounded-full px-3 py-2.5 text-xs text-white/70"
            >
              ⌘K
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
