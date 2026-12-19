import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

interface IntroProps {
  onDone: () => void
}

const letterStyle = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties

/*
  Cinematic intro — plays once per browser session, ~2s total.
  - Skipped entirely for prefers-reduced-motion (handled in App).
  - Content renders underneath, so the page is never blocked if
    this animation fails for any reason.
  - A visible Skip button lets anyone leave immediately.
*/
export default function Intro({ onDone }: IntroProps) {
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    setLeaving(true)
    window.setTimeout(onDone, 680)
  }

  useEffect(() => {
    const timer = window.setTimeout(finish, 1750)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const first = 'SHIVPRASAD'
  const last = 'PATIL'

  return (
    <div
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink px-6 text-cream ${
        leaving ? 'intro-exit' : ''
      }`}
      role="presentation"
      aria-hidden={leaving}
    >
      <p className="sr-only">Shivprasad Patil — MERN Stack Developer</p>
      <div aria-hidden="true" className="text-center">
        <p className="font-display text-[clamp(2rem,9vw,4.6rem)] leading-none font-semibold tracking-[0.08em]">
          {first.split('').map((letter, i) => (
            <span key={`f-${i}`} className="intro-letter" style={letterStyle(i)}>
              {letter}
            </span>
          ))}
          <span className="mx-[0.18em] inline-block text-accent">
            {last.split('').map((letter, i) => (
              <span key={`l-${i}`} className="intro-letter" style={letterStyle(first.length + i)}>
                {letter}
              </span>
            ))}
          </span>
        </p>
        <div className="mx-auto mt-7 h-px w-[min(420px,72vw)] overflow-hidden bg-cream/15">
          <div className="intro-progress h-full w-full bg-accent" />
        </div>
        <p className="intro-role mt-6 font-mono text-[clamp(0.62rem,2.6vw,0.8rem)] font-medium text-cream/80 uppercase">
          MERN Stack Developer
        </p>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] min-h-11 rounded-full border border-cream/30 px-5 font-mono text-xs tracking-[0.2em] text-cream/85 uppercase transition hover:border-cream hover:text-cream active:scale-95"
      >
        Skip
      </button>
    </div>
  )
}
