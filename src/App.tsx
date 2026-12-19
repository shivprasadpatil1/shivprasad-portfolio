import { useCallback, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Services from './components/Services'
import Skills from './components/Skills'
import WhyWorkWithMe from './components/WhyWorkWithMe'

const INTRO_KEY = 'sp-portfolio-intro-seen'

function shouldPlayIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return window.sessionStorage.getItem(INTRO_KEY) !== '1'
  } catch {
    return false
  }
}

export default function App() {
  const [introPlaying, setIntroPlaying] = useState(shouldPlayIntro)

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* private mode — intro simply plays again next load */
    }
    setIntroPlaying(false)
  }, [])

  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to projects
      </a>

      {introPlaying ? <Intro onDone={finishIntro} /> : null}

      <Navbar />
      <main>
        <Hero ready={!introPlaying} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <WhyWorkWithMe />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
