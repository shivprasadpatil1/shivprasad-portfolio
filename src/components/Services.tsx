import { services } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'

export default function Services() {
  return (
    <section id="services" className="bg-paper-2/60">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <SectionHeading
          eyebrow="What I Do"
          title="Development services for teams and clients."
          intro="Whether you are hiring a developer or need a website built for your business, this is the work I can take on."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 80} className="h-full">
              <article className="group flex h-full flex-col bg-paper p-6 transition-colors duration-300 hover:bg-ink sm:p-7">
                <p className="font-mono text-[0.68rem] tracking-[0.25em] text-accent-dark transition-colors group-hover:text-[#e8a37c]">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-xl leading-snug font-semibold transition-colors group-hover:text-cream">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-smoke transition-colors group-hover:text-cream/70">
                  {service.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
