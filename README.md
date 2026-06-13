# Eduan Roci — Portfolio v3

A single-page portfolio for **Eduan Roci, AI Engineer @ Atos Switzerland**.
Liquid-glass surfaces over a near-black backdrop, organised around a computer-vision
**"live inference HUD"** concept: a reticle cursor, telemetry readouts, and a
detection-frame motif (scan → lock → confidence count-up) on the hero name, the
portrait, and the project cards.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- [`motion`](https://motion.dev) (Framer Motion) for orchestration
- `lucide-react` icons · [skillicons.dev](https://skillicons.dev) for tech logos
- `@emailjs/browser` for the contact form

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
```

## Environment (EmailJS)

Secrets live in `.env` (git-ignored). Copy `.env.example` → `.env` and fill in:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

The contact form sends the template variables `from_name`, `from_email`,
`to_name`, `message` — matching the existing EmailJS template. If you change the
template, keep those variable names (or update `src/components/Contact.tsx`).

> The keys previously lived in source in plain text. They're now in `.env`. An
> EmailJS public key is low-risk by design, but consider rotating the service /
> template IDs.

## Editing content

All copy and data lives in **`src/data/content.ts`** — name, taglines, hero text,
socials, the four skill categories (with confidence scores), the five projects, and
the about bio/facts/hobbies. Components stay presentational, so this is the only
file you normally touch to update content.

- **Project names** (`PlanSight`, `LedgerLens`, `RoadEye`, `VoiceReach`) are
  NDA-safe renames of private client/product repos — swap them freely.
- **Portrait** lives at `src/assets/eduan.jpg` (square). Replace the file to update it.
- **Hero inputs** are `src/assets/hero/01–04.jpg`, cycled in the interactive
  "inference viewport". Replace them (keep portrait 2:3, dark background) and adjust
  their detection labels/order in `src/components/InferenceViewport.tsx`.

## Accessibility / motion

Everything honours `prefers-reduced-motion`: the reticle cursor, scan/count-up,
orb drift, hero detections, and scroll reveals all disable, taglines render static.
You can also toggle motion live from the **⌘K command palette** ("Reduce motion").

## Notes

- `npm audit` reports 2 advisories in `esbuild` (pulled in by Vite). They affect the
  **dev server only**, not the production build; the fix is a breaking Vite major, so
  it's intentionally not applied.
- Deploy anywhere static (Vercel / Netlify / Cloudflare Pages). Set the three
  `VITE_EMAILJS_*` env vars in the host's dashboard.
