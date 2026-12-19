import { skillGroups } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'

/* Short monogram for each technology — recognisable without an icon CDN. */
const monograms: Record<string, string> = {
  HTML5: 'H5',
  CSS3: 'C3',
  JavaScript: 'JS',
  TypeScript: 'TS',
  'React.js': 'Re',
  'Next.js': 'Nx',
  'Tailwind CSS': 'Tw',
  Bootstrap: 'Bs',
  'Redux Toolkit': 'Rx',
  'Node.js': 'Nd',
  'Express.js': 'Ex',
  'REST APIs': 'API',
  'JWT Authentication': 'JWT',
  bcrypt: 'bc',
  MongoDB: 'Mg',
  Mongoose: 'Mo',
  PostgreSQL: 'Pg',
  Git: 'Git',
  GitHub: 'GH',
  Postman: 'Pm',
  'VS Code': 'VS',
  Vite: 'Vi',
  Axios: 'Ax',
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="The stack I actually build with."
          intro="No percentage bars — just the technologies I have used in my internship and in the live projects below."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 90}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-white/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_20px_44px_rgba(22,19,14,0.09)]">
                <p className="font-mono text-[0.68rem] tracking-[0.25em] text-accent-dark uppercase">
                  0{groupIndex + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-smoke">{group.note}</p>
                <ul className="mt-6 space-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="group/skill flex min-h-11 items-center gap-3 rounded-xl border border-line bg-paper px-3 py-2 transition hover:border-accent/60"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-9 shrink-0 items-center justify-center rounded-lg bg-ink font-mono text-[0.68rem] font-semibold text-cream transition group-hover/skill:bg-accent-dark"
                      >
                        {monograms[skill] ?? skill.slice(0, 2)}
                      </span>
                      <span className="text-sm font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
