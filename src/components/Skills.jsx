import { Code2, Layers, Database, Brain, Wrench } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skills } from '../data/portfolio'

const icons = { code: Code2, layers: Layers, database: Database, brain: Brain, wrench: Wrench }

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading num="04" title="Skills & Technologies" />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon] ?? Code2
          return (
            <Reveal key={group.category} delay={i * 0.06} className="h-full">
              <div className="group h-full rounded-xl border border-zinc-200 bg-white/60 p-6 backdrop-blur transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-violet-500/5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-accent/10 p-2.5 text-accent transition-transform group-hover:scale-110">
                    <Icon size={18} />
                  </span>
                  <p className="font-display font-semibold text-zinc-900 dark:text-white">
                    {group.category}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-white/70 px-3 py-1.5 font-mono text-[13px] text-zinc-600 transition-colors hover:border-accent/50 hover:text-accent dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-accent/50 dark:hover:text-accent"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
