import { navLinks, profile } from '../data/portfolio'
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-cream">
      <div className="page-pad mx-auto w-full max-w-7xl pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-col gap-10 border-b border-line-dark pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <a href="#home" className="flex min-h-11 items-center gap-3" aria-label="Back to top — Shivprasad Patil">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream font-display text-base font-bold text-ink">
                SP
              </span>
              <span className="leading-tight">
                <span className="block font-semibold">Shivprasad Patil</span>
                <span className="block font-mono text-[0.62rem] tracking-[0.22em] text-cream/60 uppercase">
                  MERN Stack Developer
                </span>
              </span>
            </a>
            <p className="mt-5 leading-relaxed text-cream/65">
              Building modern web applications that solve real problems — with React, Node.js,
              Express.js and MongoDB.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[0.68rem] font-semibold tracking-[0.28em] text-cream/50 uppercase">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-3 lg:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="link-sweep inline-flex min-h-11 items-center text-sm text-cream/80 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[0.68rem] font-semibold tracking-[0.28em] text-cream/50 uppercase">
              Connect
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
              >
                <GithubIcon width={18} height={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
              >
                <LinkedinIcon width={18} height={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.email}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
              >
                <MailIcon width={18} height={18} />
              </a>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 block min-h-11 py-2 text-sm break-all text-cream/80 underline decoration-cream/30 underline-offset-4 transition hover:text-cream"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
          <p className="text-sm text-cream/55">
            © {year} Shivprasad Mahadev Patil. Built with React, TypeScript, Vite and Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/30 px-5 text-sm font-semibold transition hover:border-cream hover:bg-cream hover:text-ink active:scale-95"
          >
            Back to top
            <ArrowUpIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
