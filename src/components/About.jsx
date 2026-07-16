import Reveal from './Reveal'
import { about } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-white">
          <span className="font-mono text-accent">01.</span> About Me
          <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <Reveal delay={0.1} className="md:col-span-3">
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {about.narrative}
          </p>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-2">
          <div className="space-y-4">
            <div className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-800">
              <p className="font-mono text-xs uppercase tracking-wide text-accent">Currently</p>
              <p className="mt-2 font-semibold text-zinc-900 dark:text-white">
                {about.current.role} · {about.current.company}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {about.current.location} — {about.current.period}
              </p>
            </div>

            <div className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-800">
              <p className="font-mono text-xs uppercase tracking-wide text-accent">Education</p>
              <p className="mt-2 font-semibold text-zinc-900 dark:text-white">
                {about.education.degree}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {about.education.school}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {about.education.period} · {about.education.detail}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
