import type { CSSProperties } from 'react'
import { profile, projects } from '../data/portfolio'

interface HeroProps {
  ready: boolean
}

const rise = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from './icons'

const facts = [
  { label: 'Internship', value: '11 months · MERN Stack Developer Intern' },
  { label: 'Featured work', value: '3 live projects — StayNest, QuickCompare, AccuKnox' },
  { label: 'Education', value: 'MCA · Dr. D. Y. Patil College' },
  { label: 'Based in', value: 'Pune, Maharashtra · open to remote' },
]

export default function Hero({ ready }: HeroProps) {
  return (
    <section id="home" className={`relative overflow-hidden ${ready ? 'hero-ready' : ''}`}>
      <div aria-hidden="true" className="hero-rules absolute inset-0" />
      <div className="page-pad relative mx-auto w-full max-w-7xl pt-32 pb-16 sm:pt-40 lg:pb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p
              className="hero-rise inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-line bg-white/60 py-2 pr-4 pl-3 text-[0.82rem] font-medium text-ink-2"
              style={rise(0)}
            >
              <span aria-hidden="true" className="availability-dot h-2.5 w-2.5 shrink-0 rounded-full bg-moss" />
              {profile.availability}
            </p>

            <p
              className="hero-rise mt-8 font-mono text-[0.72rem] font-semibold tracking-[0.3em] text-accent-dark uppercase"
              style={rise(1)}
            >
              {profile.name} — {profile.role}
            </p>

            <h1
              className="hero-rise mt-4 font-display text-[clamp(2.35rem,8.5vw,4.9rem)] leading-[1.04] font-semibold tracking-tight text-balance"
              style={rise(2)}
            >
              Building Modern Web Applications That Solve{' '}
              <em className="text-accent-dark italic">Real Problems.</em>
            </h1>

            <p
              className="hero-rise mt-6 max-w-xl text-base leading-relaxed text-smoke sm:text-lg"
              style={rise(3)}
            >
              {profile.supporting}
            </p>

            <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={rise(4)}>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-cream transition hover:bg-accent-dark active:scale-95"
              >
                Hire Me
                <ArrowRightIcon width={17} height={17} />
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center rounded-full border border-ink/30 px-7 text-sm font-semibold transition hover:border-ink hover:bg-paper-2 active:scale-95"
              >
                View Projects
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-accent-dark underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent active:scale-95"
              >
                <DownloadIcon width={17} height={17} />
                Download Resume
              </a>
            </div>

            <div className="hero-rise mt-8 flex flex-wrap items-center gap-3" style={rise(5)}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/60 transition hover:border-ink active:scale-95"
              >
                <GithubIcon width={19} height={19} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/60 transition hover:border-ink active:scale-95"
              >
                <LinkedinIcon width={19} height={19} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/60 transition hover:border-ink active:scale-95"
              >
                <MailIcon width={19} height={19} />
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm text-smoke">
                <MapPinIcon width={16} height={16} />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Fact panel — real details only, no invented numbers */}
          <aside
            className="hero-rise rounded-3xl border border-line bg-white/70 p-6 shadow-[0_24px_60px_rgba(22,19,14,0.08)] sm:p-7"
            style={rise(3)}
            aria-label="Profile summary"
          >
            <p className="font-mono text-[0.68rem] font-semibold tracking-[0.28em] text-smoke uppercase">
              At a glance
            </p>
            <dl className="mt-5 divide-y divide-line">
              {facts.map((fact) => (
                <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[0.68rem] tracking-[0.2em] text-accent-dark uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[0.95rem] leading-snug font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-2xl bg-ink p-4 font-mono text-[0.78rem] leading-relaxed text-cream/90">
              <span className="text-[#e8a37c]">const</span> stack = [
              <span className="text-cream">'React'</span>,{' '}
              <span className="text-cream">'Node.js'</span>,{' '}
              <span className="text-cream">'Express'</span>,{' '}
              <span className="text-cream">'MongoDB'</span>]
            </div>
          </aside>
        </div>

        {/* Featured project strip */}
        <div className="hero-rise mt-16 border-t border-line pt-6" style={rise(6)}>
          <ul className="grid gap-2 sm:grid-cols-3 sm:gap-6">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href="#projects"
                  className="group flex min-h-11 items-center justify-between gap-3 rounded-xl px-2 py-2 transition hover:bg-paper-2"
                >
                  <span className="min-w-0">
                    <span className="font-mono text-[0.68rem] tracking-[0.22em] text-accent-dark">
                      {project.index}
                    </span>
                    <span className="block truncate font-display text-lg font-semibold">
                      {project.name}
                    </span>
                    <span className="block truncate text-sm text-smoke">{project.tagline}</span>
                  </span>
                  <ArrowUpRightIcon
                    width={18}
                    height={18}
                    className="shrink-0 text-smoke transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-dark"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
