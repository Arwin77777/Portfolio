import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-6 py-8 text-center dark:border-zinc-800/80">
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
        Designed &amp; built by{' '}
        <span className="text-zinc-700 dark:text-zinc-300">{profile.name}</span> ·{' '}
        {new Date().getFullYear()}
      </p>
      <p className="mt-1.5 font-mono text-[11px] text-zinc-400 dark:text-zinc-600">
        React · Tailwind CSS · Framer Motion
      </p>
    </footer>
  )
}
