import { Layers, Brain, ScanFace, Folder } from 'lucide-react'
import { GithubIcon } from './icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolio'

const icons = { layers: Layers, brain: Brain, scan: ScanFace }

function ProjectVisual({ project }) {
  const Icon = icons[project.icon] ?? Folder
  return (
    <div className="relative flex h-full min-h-56 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10 dark:border-zinc-800">
      <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center gap-6 p-8">
        <span className="rounded-2xl border border-accent/25 bg-white/70 p-5 text-accent shadow-lg shadow-violet-500/10 backdrop-blur dark:bg-zinc-900/70">
          <Icon size={40} strokeWidth={1.5} />
        </span>
        <div className="flex gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-zinc-200 bg-white/70 px-3 py-2 text-center backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <p className="font-display text-sm font-bold text-gradient">{m.value}</p>
              <p className="mt-0.5 max-w-24 text-[10px] leading-tight text-zinc-500 dark:text-zinc-400">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        num="03"
        title="Things I've Built"
        sub="A selection of projects that show how I think — systems first, measured outcomes, shipped to real users."
      />

      <div className="mt-14 space-y-16">
        {projects.map((project, i) => {
          const reversed = i % 2 === 1
          return (
            <Reveal key={project.title} delay={0.05}>
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <ProjectVisual project={project} />

                <div className={reversed ? 'lg:text-right' : ''}>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    {project.kicker}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
                    {project.title}
                  </h3>
                  <div
                    className={`mt-4 rounded-xl border border-zinc-200 bg-white/70 p-5 text-left leading-relaxed text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 ${
                      reversed ? 'lg:-mr-0 lg:ml-0' : ''
                    }`}
                  >
                    {project.description}
                  </div>
                  <div
                    className={`mt-4 flex flex-wrap gap-2 ${reversed ? 'lg:justify-end' : ''}`}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-dark dark:text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className={`mt-5 flex ${reversed ? 'lg:justify-end' : ''}`}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-sm font-medium text-zinc-600 transition-colors hover:text-accent dark:text-zinc-400 dark:hover:text-accent"
                    >
                      <GithubIcon size={17} /> View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
