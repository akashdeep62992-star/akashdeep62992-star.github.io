import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import OpenSource from './components/OpenSource.jsx'
import Achievements from './components/Achievements.jsx'
import Now from './components/Now.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <Skills />
        <OpenSource />
        <Achievements />
        <Now />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
