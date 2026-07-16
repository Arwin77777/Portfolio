import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-6 py-8 text-center dark:border-zinc-800">
      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
        Designed &amp; built by {profile.name} · {new Date().getFullYear()}
      </p>
    </footer>
  )
}
