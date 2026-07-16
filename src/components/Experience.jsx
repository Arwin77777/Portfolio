import { MapPin } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data/portfolio'

function HighlightedText({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>
  const [before, after] = text.split(highlight)
  return (
    <>
      {before}
      <span className="font-medium text-zinc-900 dark:text-zinc-100">{highlight}</span>
      {after}
    </>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading num="02" title="Where I've Worked" />

      <div className="relative mt-14 space-y-12 before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-zinc-200 before:to-transparent dark:before:via-zinc-800 md:before:left-[9px]">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1}>
            <div className="relative pl-10 md:pl-14">
              <span className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center md:h-5 md:w-5">
                <span className="absolute h-full w-full rounded-full bg-accent/20" />
                <span className="h-2 w-2 rounded-full bg-accent md:h-2.5 md:w-2.5" />
              </span>

              <div className="rounded-xl border border-zinc-200 bg-white/60 p-7 backdrop-blur transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-violet-500/5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">
                    {job.role} <span className="text-accent">@ {job.company}</span>
                  </h3>
                  <span className="rounded-full border border-zinc-200 px-3 py-1 font-mono text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                    {job.period}
                  </span>
                </div>

                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-500">
                  <MapPin size={13} className="text-accent" /> {job.location}
                </p>

                <ul className="mt-5 space-y-4">
                  {job.points.map((point) => (
                    <li key={point.text} className="flex gap-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                      <span>
                        <HighlightedText text={point.text} highlight={point.highlight} />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-dark dark:text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
