import { whyWorkWithMe } from '../data/portfolio'
import Reveal, { SectionHeading } from './Reveal'
import { ArrowRightIcon } from './icons'

export default function WhyWorkWithMe() {
  return (
    <section id="why">
      <div className="page-pad mx-auto w-full max-w-7xl py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why Work With Me"
              title={
                <>
                  No exaggerated claims. <em className="text-accent-dark italic">Just how I work.</em>
                </>
              }
              intro="I am early in my career and I say that plainly. What I offer is solid MERN fundamentals, deployed projects you can inspect, and honest communication."
            />
            <Reveal delay={140} className="mt-8">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-cream transition hover:bg-accent-dark active:scale-95"
              >
                Start a Conversation
                <ArrowRightIcon width={17} height={17} />
              </a>
            </Reveal>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {whyWorkWithMe.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 60}>
                <div className="grid gap-1.5 py-5 sm:grid-cols-[3rem_1fr] sm:gap-4">
                  <span className="font-mono text-sm font-semibold text-accent-dark">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-smoke">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
