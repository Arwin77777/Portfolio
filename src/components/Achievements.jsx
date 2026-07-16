import { Trophy, Medal, Rocket, Award } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { achievements } from '../data/portfolio'

const icons = { trophy: Trophy, medal: Medal, rocket: Rocket }

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading num="05" title="Recognition" />

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = icons[item.icon] ?? Award
          return (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-xl border border-zinc-200 bg-white/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-violet-500/10 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-violet-500/15 to-fuchsia-500/10 blur-xl transition-opacity group-hover:opacity-100 lg:opacity-0"
                />
                <span className="relative inline-flex rounded-xl bg-gradient-to-br from-accent/15 to-fuchsia-500/15 p-3 text-accent">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <p className="relative mt-4 font-display font-semibold leading-snug text-zinc-900 dark:text-white">
                  {item.title}
                </p>
                <p className="relative mt-1.5 font-mono text-xs text-accent-dark dark:text-accent">
                  {item.org}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {item.note}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
