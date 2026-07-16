import Reveal from './Reveal'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-white">
          <span className="font-mono text-accent">04.</span> Skills
          <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.08}>
            <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-800">
              <p className="font-mono text-xs uppercase tracking-wide text-accent">
                {group.category}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-200 px-3 py-1.5 font-mono text-sm text-zinc-700 transition-colors hover:border-accent hover:text-accent dark:border-zinc-700 dark:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
