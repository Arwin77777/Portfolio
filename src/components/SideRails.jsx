import { GithubIcon, LinkedinIcon } from './icons'
import { Mail } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function SideRails() {
  return (
    <>
      <div className="fixed bottom-0 left-8 z-40 hidden flex-col items-center gap-5 lg:flex">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-accent dark:text-zinc-500 dark:hover:text-accent"
        >
          <GithubIcon size={19} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-accent dark:text-zinc-500 dark:hover:text-accent"
        >
          <LinkedinIcon size={19} />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="text-zinc-400 transition-all hover:-translate-y-1 hover:text-accent dark:text-zinc-500 dark:hover:text-accent"
        >
          <Mail size={19} />
        </a>
        <span className="h-24 w-px bg-zinc-300 dark:bg-zinc-800" />
      </div>

      <div className="fixed bottom-0 right-8 z-40 hidden flex-col items-center gap-6 lg:flex">
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-xs tracking-widest text-zinc-400 transition-all hover:-translate-y-1 hover:text-accent dark:text-zinc-500 dark:hover:text-accent"
          style={{ writingMode: 'vertical-rl' }}
        >
          {profile.email}
        </a>
        <span className="h-24 w-px bg-zinc-300 dark:bg-zinc-800" />
      </div>
    </>
  )
}
