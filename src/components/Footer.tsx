import { NAME, SOCIALS } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-8 sm:px-12">
      <div className="font-mono-g mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
        <span>© 2026 {NAME} · Bern, CH</span>
        <div className="flex flex-wrap justify-center gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
