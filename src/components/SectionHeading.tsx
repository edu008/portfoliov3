import Reveal from './Reveal'

interface Props {
  index: string
  eyebrow: string
  title: string
  className?: string
}

/** Shared eyebrow + heading, styled like a detection class label. */
export default function SectionHeading({ index, eyebrow, title, className = '' }: Props) {
  return (
    <Reveal className={className}>
      <p className="font-mono-g text-xs uppercase tracking-[0.25em] text-signal">
        <span className="text-white/30">{index} /</span> class: {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-4xl">{title}</h2>
    </Reveal>
  )
}
