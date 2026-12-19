import { experience } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'
import { CheckIcon } from './icons'

export default function Experience() {
  return (
    <section id="experience">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Experience"
              title="Where I learned to ship real modules."
              intro="An 11-month internship working across the full MERN stack — described exactly as it was, nothing inflated."
            />
          </div>

          <Reveal delay={100}>
            <div className="relative border-l border-line pl-8 sm:pl-10">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-[3px] border-paper bg-accent"
              />
              <p className="font-mono text-[0.7rem] font-semibold tracking-[0.24em] text-accent-dark uppercase">
                {experience.duration}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.55rem,4.5vw,2.2rem)] leading-tight font-semibold">
                {experience.role}
              </h3>
              <p className="mt-1.5 text-lg font-medium text-smoke">{experience.company}</p>

              <ul className="mt-7 space-y-3.5">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-ink-2">
                    <CheckIcon width={18} height={18} className="mt-1 shrink-0 text-moss" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-2">
                {['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git & GitHub'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-white/70 px-3 py-1.5 font-mono text-[0.7rem] font-medium"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
