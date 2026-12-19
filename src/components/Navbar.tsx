import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { CloseIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, MenuIcon } from './icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const closeRef = useRef<HTMLButtonElement | null>(null)

  /* Header background after scrolling a little */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Active section via IntersectionObserver (no scroll polling) */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* Mobile menu: Escape to close, lock body scroll, focus the close button */
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-paper/92 shadow-[0_10px_36px_rgba(22,19,14,0.07)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="page-pad mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between gap-3"
      >
        <a href="#home" className="flex min-h-11 shrink-0 items-center gap-3" aria-label="Shivprasad Patil — home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-display text-base font-bold text-cream">
            SP
          </span>
          <span className="hidden leading-tight min-[420px]:block">
            <span className="block text-[0.95rem] font-semibold tracking-tight">Shivprasad Patil</span>
            <span className="block font-mono text-[0.62rem] tracking-[0.22em] text-smoke uppercase">
              MERN Stack Developer
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                data-active={active === link.id}
                aria-current={active === link.id ? 'true' : undefined}
                className={`link-sweep inline-flex min-h-11 items-center text-sm font-medium transition-colors ${
                  active === link.id ? 'text-ink' : 'text-smoke hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={profile.resume}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-4 text-sm font-semibold transition hover:border-ink hover:bg-ink hover:text-cream active:scale-95"
          >
            <DownloadIcon width={16} height={16} />
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-95"
          >
            Hire Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition hover:bg-paper-2 active:scale-95 lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="menu-in absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.25rem)] overflow-y-auto bg-ink text-cream lg:hidden"
        >
          <div className="page-pad mx-auto flex min-h-full w-full max-w-7xl flex-col py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
            <ul className="divide-y divide-line-dark border-y border-line-dark">
              {navLinks.map((link, i) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between py-3 font-display text-2xl font-medium transition-colors hover:text-[#e8a37c]"
                  >
                    {link.label}
                    <span className="font-mono text-xs tracking-[0.25em] text-cream/50">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <a
                href={profile.resume}
                download
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream/35 px-4 text-sm font-semibold transition hover:border-cream active:scale-95"
              >
                <DownloadIcon width={16} height={16} />
                Resume
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-dark active:scale-95"
              >
                Hire Me
              </a>
            </div>

            <div className="mt-auto flex items-center gap-3 pt-10">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream active:scale-95"
              >
                <GithubIcon width={18} height={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream active:scale-95"
              >
                <LinkedinIcon width={18} height={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition hover:border-cream active:scale-95"
              >
                <MailIcon width={18} height={18} />
              </a>
              <span className="ml-1 text-sm text-cream/65">{profile.location}</span>
            </div>

            {/* Focus target so keyboard users land inside the menu */}
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="sr-only">
              Close menu
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
