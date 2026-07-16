import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import Reveal from './Reveal'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-2xl px-6 py-28 text-center">
      <Reveal>
        <p className="font-mono text-sm text-accent">06. What's Next?</p>
        <h2 className="mt-3 text-3xl font-bold text-zinc-900 sm:text-4xl dark:text-white">
          Get In Touch
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          I'm always open to discussing new projects, ideas, or opportunities. My inbox is
          always open — let's build something.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-8 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-accent-dark"
        >
          <Mail size={16} /> Say Hello
        </a>

        <div className="mt-10 flex items-center justify-center gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-accent dark:text-zinc-400"
          >
            <GithubIcon size={18} />
            <span className="font-mono text-sm">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-accent dark:text-zinc-400"
          >
            <LinkedinIcon size={18} />
            <span className="font-mono text-sm">LinkedIn</span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
