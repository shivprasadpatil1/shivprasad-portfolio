import { education, profile } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'
import { ArrowRightIcon, DownloadIcon } from './icons'

const highlights = ['React & Next.js', 'Node.js & Express.js', 'MongoDB & PostgreSQL', 'REST APIs & JWT Auth']

export default function About() {
  return (
    <section id="about" className="bg-paper-2/60">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About"
              title={
                <>
                  A developer who builds the <em className="text-accent-dark italic">whole product</em>,
                  not just the screen.
                </>
              }
            />
            <Reveal delay={120} className="mt-8">
              <div className="rounded-3xl bg-ink p-7 text-cream sm:p-8">
                <p className="font-display text-6xl font-semibold" aria-hidden="true">
                  SP
                </p>
                <p className="mt-4 text-lg font-semibold">{profile.fullName}</p>
                <p className="mt-1 text-sm text-cream/70">{profile.roleLine}</p>
                <p className="mt-1 text-sm text-cream/70">{profile.location}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology highlights">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-cream/25 px-3 py-1.5 text-xs font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={80}>
              <div className="space-y-5 text-base leading-relaxed text-ink-2 sm:text-lg">
                <p>
                  I am a MERN Stack Developer from Pune. I completed an 11-month internship as a
                  MERN Stack Developer Intern at Ishwarya BI Technologies Pvt. Ltd, where I built
                  responsive modules with React and Next.js and worked on Node.js, Express.js and
                  MongoDB APIs — frontend and backend, not one side only.
                </p>
                <p>
                  My approach is practical: understand the real problem first, design the data and
                  the rules, then build the interface around them. That is how StayNest handles rent
                  billing edge cases, and how QuickCompare keeps role checks on the server instead
                  of trusting the browser.
                </p>
                <p>
                  I care about clean, maintainable code, layouts that genuinely work on a phone, and
                  being honest about what a project does. I am now looking for a full-time MERN /
                  Full Stack role, and I also take on freelance web projects.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <h3 className="mt-10 font-mono text-[0.72rem] font-semibold tracking-[0.28em] text-accent-dark uppercase">
                Education
              </h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {education.map((item) => (
                  <li key={item.degree} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4">
                    <span className="font-display text-xl font-semibold">{item.degree}</span>
                    <span className="min-w-0 flex-1 text-[0.95rem] text-ink-2">{item.school}</span>
                    <span className="text-sm whitespace-nowrap text-smoke">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={220} className="mt-9 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-accent-dark active:scale-95"
              >
                <DownloadIcon width={17} height={17} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/30 px-6 text-sm font-semibold transition hover:border-ink hover:bg-paper active:scale-95"
              >
                Let&apos;s Talk
                <ArrowRightIcon width={17} height={17} />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
