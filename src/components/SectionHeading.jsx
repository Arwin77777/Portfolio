import Reveal from './Reveal'

export default function SectionHeading({ num, title, sub }) {
  return (
    <Reveal>
      <p className="font-mono text-sm text-accent">
        {num}. <span className="text-zinc-400 dark:text-zinc-600">—</span>
      </p>
      <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {sub && <p className="mt-3 max-w-xl text-zinc-500 dark:text-zinc-400">{sub}</p>}
      <div className="mt-6 h-px w-full bg-gradient-to-r from-accent/40 via-zinc-200 to-transparent dark:via-zinc-800" />
    </Reveal>
  )
}
