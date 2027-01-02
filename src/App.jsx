import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Research from './components/Research.jsx'
import Internships from './components/Internships.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Navbar />
      <main className="site-content">
        <Hero />
        <Projects />
        <Research />
        <Internships />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
