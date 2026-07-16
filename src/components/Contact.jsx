import { useState } from 'react'
import { Mail, Copy, Check, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import Reveal from './Reveal'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — mailto link still works */
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-3xl overflow-hidden px-6 py-32 text-center">
      <div
        aria-hidden="true"
        className="glow-violet absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      <Reveal className="relative">
        <p className="font-mono text-sm text-accent">06. What's Next?</p>
        <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
          Let's build <span className="text-gradient">something.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          I'm always open to discussing new projects, ideas, or opportunities — whether it's a
          full-stack product, an ML-powered feature, or something in between. My inbox is always
          open.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-7 py-3.5 font-mono text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110"
          >
            <Send size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            Say Hello
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white/50 px-5 py-3.5 font-mono text-sm text-zinc-600 backdrop-blur transition-all hover:border-accent hover:text-accent dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-accent dark:hover:text-accent"
          >
            {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-accent dark:text-zinc-400 dark:hover:text-accent"
          >
            <GithubIcon size={18} />
            <span className="font-mono text-sm">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-accent dark:text-zinc-400 dark:hover:text-accent"
          >
            <LinkedinIcon size={18} />
            <span className="font-mono text-sm">LinkedIn</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-accent dark:text-zinc-400 dark:hover:text-accent"
          >
            <Mail size={18} />
            <span className="font-mono text-sm">Email</span>
          </a>
        </div>
      </Reveal>
    </section>
  )
}
