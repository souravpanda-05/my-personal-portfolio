
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import Intro from './components/Intro'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      {/* Main Portfolio */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />

      {/* Cinematic Intro Overlay */}
      <AnimatePresence>
        {showIntro && (
          <Intro
            key="portfolio-intro"
            onComplete={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
