import { motion } from 'framer-motion'
import { Mail, ArrowRight, ChevronDown, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { profile } from '../data/portfolio'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

function TerminalCard() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-zinc-200 bg-white/80 shadow-xl shadow-violet-500/5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
      <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-2 font-mono text-xs text-zinc-400 dark:text-zinc-500">
          arwin@dev ~ %
        </span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed">
        <p className="text-zinc-400 dark:text-zinc-500">
          <span className="text-emerald-500">➜</span> <span className="text-accent">~</span> cat
          developer.js
        </p>
        <p>
          <span className="text-accent-2">const</span>{' '}
          <span className="text-zinc-800 dark:text-zinc-200">developer</span>{' '}
          <span className="text-zinc-400">=</span> <span className="text-zinc-400">{'{'}</span>
        </p>
        <p className="pl-5">
          <span className="text-sky-600 dark:text-sky-400">name</span>
          <span className="text-zinc-400">:</span>{' '}
          <span className="text-emerald-600 dark:text-emerald-400">'{profile.name}'</span>
          <span className="text-zinc-400">,</span>
        </p>
        <p className="pl-5">
          <span className="text-sky-600 dark:text-sky-400">stack</span>
          <span className="text-zinc-400">:</span>{' '}
          <span className="text-zinc-400">[</span>
          <span className="text-emerald-600 dark:text-emerald-400">'React'</span>
          <span className="text-zinc-400">,</span>{' '}
          <span className="text-emerald-600 dark:text-emerald-400">'Node'</span>
          <span className="text-zinc-400">,</span>{' '}
          <span className="text-emerald-600 dark:text-emerald-400">'Spring'</span>
          <span className="text-zinc-400">],</span>
        </p>
        <p className="pl-5">
          <span className="text-sky-600 dark:text-sky-400">focus</span>
          <span className="text-zinc-400">:</span>{' '}
          <span className="text-emerald-600 dark:text-emerald-400">'LLMs & applied ML'</span>
          <span className="text-zinc-400">,</span>
        </p>
        <p className="pl-5">
          <span className="text-sky-600 dark:text-sky-400">ships</span>
          <span className="text-zinc-400">:</span>{' '}
          <span className="text-amber-600 dark:text-amber-400">true</span>
          <span className="text-zinc-400">,</span>
        </p>
        <p>
          <span className="text-zinc-400">{'}'}</span>
          <span className="text-zinc-400">;</span>
          <span className="animate-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div aria-hidden="true" className="bg-dots absolute inset-0" />
      <div
        aria-hidden="true"
        className="glow-violet absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full"
      />
      <div
        aria-hidden="true"
        className="glow-fuchsia absolute -right-20 top-1/3 h-[28rem] w-[28rem] rounded-full"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-16 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:pt-24">
        <div>
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {profile.firstName}
            <br />
            <span className="text-gradient">{profile.name.split(' ')[1]}.</span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 font-mono text-base text-zinc-500 sm:text-lg dark:text-zinc-400"
          >
            {profile.role} <span className="text-accent">·</span> {profile.roleSub}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-4 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-500"
          >
            <MapPin size={14} className="text-accent" /> {profile.location}
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-mono text-sm font-medium text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white/50 px-6 py-3 font-mono text-sm font-medium text-zinc-700 backdrop-blur transition-all hover:border-accent hover:text-accent dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:border-accent dark:hover:text-accent"
            >
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-9 flex items-center gap-5 lg:hidden"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-colors hover:text-accent"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition-colors hover:text-accent"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-zinc-400 transition-colors hover:text-accent"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="hidden justify-center lg:flex"
        >
          <TerminalCard />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-400 transition-colors hover:text-accent dark:text-zinc-600"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="block"
        >
          <ChevronDown size={22} />
        </motion.span>
      </motion.a>
    </section>
  )
}
