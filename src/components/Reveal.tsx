import { createElement, useEffect, useRef } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

/*
  Scroll-reveal wrapper using IntersectionObserver.
  Content is visible by default if JS/IO is unavailable, and
  prefers-reduced-motion disables the transform in CSS.
*/
interface RevealProps {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
}

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return createElement(
    Tag,
    {
      ref,
      className: `reveal ${className}`,
      style: { '--reveal-delay': `${delay}ms` } as CSSProperties,
      ...rest,
    },
    children,
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  intro?: string
  dark?: boolean
}

export function SectionHeading({ eyebrow, title, intro, dark = false }: SectionHeadingProps) {
  return (
    <Reveal className="max-w-3xl">
      <p
        className={`font-mono text-[0.72rem] font-semibold tracking-[0.28em] uppercase ${
          dark ? 'text-[#e8a37c]' : 'text-accent-dark'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-[clamp(1.9rem,5.5vw,3.1rem)] leading-[1.08] font-semibold text-balance ${
          dark ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-cream/70' : 'text-smoke'}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  )
}
