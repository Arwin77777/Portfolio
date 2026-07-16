import Reveal from './Reveal'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-white">
          <span className="font-mono text-accent">02.</span> Experience
          <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
      </Reveal>

      <div className="mt-10 space-y-8">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="relative rounded-lg border border-zinc-200 p-6 transition-colors hover:border-accent/50 dark:border-zinc-800">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  {job.role} <span className="text-accent">@ {job.company}</span>
                </h3>
                <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                  {job.period}
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-zinc-600 dark:text-zinc-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
