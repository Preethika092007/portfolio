import React, { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar'
import Home from './sections/Home'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Certificates from './sections/Certificates'
import Resume from './sections/Resume'
import About from './sections/About'
import Contact from './sections/Contact'
import ScrollProgress from './components/ScrollProgress'
import MouseGlow from './components/MouseGlow'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="app">
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      <main>
        <Home />
        <Projects />
        <Skills />
        <Certificates />
        <Resume />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        © {new Date().getFullYear()} Preethika S — Built with React &amp; ❤️
      </footer>
    </div>
  )
}
