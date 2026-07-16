import { Briefcase, GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { about } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading num="01" title="About Me" />

      <div className="mt-12 grid gap-12 lg:grid-cols-5">
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="space-y-5">
            {about.narrative.map((para) => (
              <p key={para} className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-zinc-200 bg-white/60 p-4 text-center backdrop-blur transition-colors hover:border-accent/40 dark:border-zinc-800 dark:bg-zinc-900/40"
              >
                <p className="font-display text-2xl font-bold text-gradient">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-2">
          <div className="space-y-4">
            <div className="group rounded-xl border border-zinc-200 bg-white/60 p-6 backdrop-blur transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-violet-500/5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-accent/10 p-2.5 text-accent">
                  <Briefcase size={18} />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Currently
                </p>
              </div>
              <p className="mt-4 font-display font-semibold text-zinc-900 dark:text-white">
                {about.current.role}
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {about.current.company} · {about.current.location}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                {about.current.period}
              </p>
            </div>

            <div className="group rounded-xl border border-zinc-200 bg-white/60 p-6 backdrop-blur transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-violet-500/5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-accent/10 p-2.5 text-accent">
                  <GraduationCap size={18} />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Education
                </p>
              </div>
              <p className="mt-4 font-display font-semibold text-zinc-900 dark:text-white">
                {about.education.degree}
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {about.education.school}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                {about.education.period} · {about.education.detail}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
