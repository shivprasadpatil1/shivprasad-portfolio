import { alsoBuilt, projects } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import ProjectPreview from './ProjectPreview'
import Reveal, { SectionHeading } from './Reveal'
import { ArrowUpRightIcon, CheckIcon, GithubIcon } from './icons'

interface ProjectCardProps {
  project: Project
  flip: boolean
}

function ProjectCard({ project, flip }: ProjectCardProps) {
  return (
    <Reveal>
      <article
        className="group grid items-center gap-8 rounded-[2rem] border border-cream/12 bg-ink-2 p-5 transition duration-300 hover:border-cream/25 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10"
      >
        <div className={flip ? 'lg:order-2' : ''}>
          <ProjectPreview kind={project.preview} label={project.previewLabel} />
          <p className="mt-3 text-center font-mono text-[0.65rem] tracking-[0.18em] text-cream/40 uppercase">
            Illustrated preview — open the live demo for the real app
          </p>
        </div>

        <div className={flip ? 'lg:order-1' : ''}>
          <p className="font-mono text-[0.7rem] font-semibold tracking-[0.28em] text-[#e8a37c] uppercase">
            {project.index} · Featured Project
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.7rem,5vw,2.5rem)] leading-tight font-semibold text-cream">
            {project.name}
          </h3>
          <p className="mt-1 text-base font-medium text-cream/75">{project.tagline}</p>
          <p className="mt-4 leading-relaxed text-cream/70">{project.description}</p>

          <ul className="mt-5 space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-cream/85">
                <CheckIcon width={17} height={17} className="mt-1 shrink-0 text-[#9db89f]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-l-2 border-accent pl-4 text-[0.95rem] leading-relaxed text-cream/75">
            <span className="font-semibold text-cream">My contribution: </span>
            {project.contribution}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-cream/20 px-3 py-1.5 font-mono text-[0.7rem] font-medium text-cream/85"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} live demo (opens in a new tab)`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-95"
            >
              Live Demo
              <ArrowUpRightIcon width={16} height={16} />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cream/35 px-6 text-sm font-semibold text-cream transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
            >
              <GithubIcon width={17} height={17} />
              GitHub
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-ink">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <SectionHeading
          dark
          eyebrow="Featured Projects"
          title={
            <>
              Real products, live on the internet —{' '}
              <em className="text-[#e8a37c] italic">open them and click around.</em>
            </>
          }
          intro="Three projects that show how I work: a full-stack business system, a price-comparison marketplace, and a data-driven security dashboard."
        />

        <div className="mt-12 space-y-6 sm:space-y-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-8">
          <article className="flex flex-col gap-5 rounded-[2rem] border border-dashed border-cream/25 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.68rem] font-semibold tracking-[0.28em] text-cream/55 uppercase">
                Also built · {alsoBuilt.tagline}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-cream">{alsoBuilt.name}</h3>
              <p className="mt-2 leading-relaxed text-cream/70">{alsoBuilt.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="CodeWonders technologies">
                {alsoBuilt.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-cream/20 px-3 py-1.5 font-mono text-[0.7rem] font-medium text-cream/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={alsoBuilt.github}
              target="_blank"
              rel="noreferrer"
              aria-label="CodeWonders source code on GitHub (opens in a new tab)"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-cream/35 px-6 text-sm font-semibold text-cream transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95 lg:self-center"
            >
              <GithubIcon width={17} height={17} />
              View on GitHub
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
