import { GithubIcon } from './icons'
import Reveal from './Reveal'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-white">
          <span className="font-mono text-accent">03.</span> Projects
          <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.1} className="h-full">
            <div className="group flex h-full flex-col rounded-lg border border-zinc-200 p-6 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 dark:border-zinc-800">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-dark dark:text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono text-sm font-medium text-zinc-500 transition-colors group-hover:text-accent dark:text-zinc-400"
              >
                <GithubIcon size={16} /> View on GitHub
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
