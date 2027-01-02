import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Research from './components/Research.jsx'
import Internships from './components/Internships.jsx'
import Achievements from './components/Achievements.jsx'
import Leadership from './components/Leadership.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="site-content">
        <Hero />
        <Projects />
        <About />
        <Education />
        <Skills />
        <Research />
        <Internships />
        <Achievements />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
