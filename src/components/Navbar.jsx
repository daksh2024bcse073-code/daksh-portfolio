import { useRef, useEffect, useState } from 'react'
import { navItems } from '../data/profile'
import { ArrowUpRight, Menu, X, SquareTerminal } from 'lucide-react'
export default function Navbar() {
  const menu = useRef()
  const [active, set] = useState('home')
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    const update = () =>
      set(
        sections.filter((x) => x.getBoundingClientRect().top <= 150).at(-1)
          ?.id || 'home',
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const link = ({ id, label }) => (
    <a
      key={id}
      aria-current={active === id ? 'location' : undefined}
      href={'#' + id}
      onClick={() => menu.current.close()}
    >
      {id === 'internships' ? 'Experience' : label}
    </a>
  )
  return (
    <header>
      <nav className="between">
        <a className="brand" href="#home">
          <SquareTerminal />
          daksh.sh
        </a>
        <div className="desktop">
          {['projects', 'research', 'internships', 'skills', 'about'].map(
            (id) => link(navItems.find((v) => v.id === id)),
          )}
        </div>
        <div className="row">
          <a href="#contact" className="btn">
            Contact <ArrowUpRight />
          </a>
          <button
            aria-label="Open navigation"
            onClick={() => menu.current.showModal()}
          >
            <Menu />
          </button>
        </div>
        <dialog aria-label="Section index" ref={menu}>
          <div className="between">
            Index
            <button
              aria-label="Close navigation"
              onClick={() => menu.current.close()}
            >
              <X />
            </button>
          </div>
          {navItems.map(link)}
        </dialog>
      </nav>
    </header>
  )
}
