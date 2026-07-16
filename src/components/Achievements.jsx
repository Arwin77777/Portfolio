import { Award } from 'lucide-react'
import Reveal from './Reveal'
import { achievements } from '../data/portfolio'

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-white">
          <span className="font-mono text-accent">05.</span> Achievements
          <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="flex h-full flex-col items-start gap-3 rounded-lg border border-zinc-200 p-6 transition-colors hover:border-accent/50 dark:border-zinc-800">
              <span className="inline-flex rounded-md bg-accent/10 p-2 text-accent">
                <Award size={20} />
              </span>
              <p className="font-semibold text-zinc-900 dark:text-white">{item.title}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.org}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
