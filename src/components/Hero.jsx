import { useState, useRef } from 'react'
import {
  ArrowDown,
  X,
  Download,
  Github,
  Linkedin,
  Terminal,
  CornerDownLeft,
} from 'lucide-react'
import { links, person } from '../data/profile'

function Console() {
  const [answer, setAnswer] = useState('')
  function run(e) {
    e.preventDefault()
    const input = e.currentTarget.elements.command
    const cmd = input.value.trim().toLowerCase()
    input.value = ''
    const sections = [
      'projects',
      'research',
      'skills',
      'contact',
      'about',
      'internships',
      'education',
      'achievements',
      'leadership',
    ]
    if (sections.includes(cmd)) {
      e.currentTarget.closest('dialog').close()
      location.hash = cmd
      setAnswer('Opened ' + cmd)
    } else if (cmd === 'whoami')
      setAnswer(person.name + ' / ' + person.branch + ' / ' + person.college)
    else if (cmd === 'clear') setAnswer('')
    else
      setAnswer(
        (cmd === 'help' ? '' : 'Try help. ') +
          ['whoami', ...sections, 'clear'].join(' · '),
      )
  }
  return (
    <form onSubmit={run} className="shell">
      <div className="command-row">
        <Terminal size={17} /> <span>daksh ~</span>
        <input
          aria-label="Portfolio command"
          name="command"
          placeholder="Type help and press Enter"
          autoComplete="off"
          autoCapitalize="none"
        />
        <button aria-label="Run command">
          <CornerDownLeft size={17} />
        </button>
      </div>
      <output>{answer}</output>
    </form>
  )
}
import { research } from '../data/profile'
import { GitBranch, MapPin, GraduationCap } from 'lucide-react'

function Model() {
  const [metrics, set] = useState(false)
  return (
    <div className="model panel">
      <div className="between bar">
        <span>
          <GitBranch /> FauxHate <em>/ model</em>
        </span>
        <div className="switch">
          {['Graph', 'F1 scores'].map((x, i) => (
            <button
              key={x}
              aria-pressed={metrics === !!i}
              onClick={() => set(!!i)}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      {metrics ? (
        <div className="scores">
          {research.results.map((r) => (
            <div key={r.label}>
              {r.label}
              <meter min="0" max="1" value={r.f1} />
              {r.f1.toFixed(2)}
            </div>
          ))}
        </div>
      ) : (
        <svg
          viewBox="0 0 480 250"
          role="img"
          aria-label="Tokens enter a shared XLM-R encoder with separate classification heads for fake content, hate speech, target and severity"
        >
          {['Tokens', 'XLM-R', 'Task heads'].map((v, i) => (
            <text key={v} x={[63, 222, 391][i]} y="32">
              {v}
            </text>
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <rect x="36" y={55 + i * 24} width="54" height="14" rx="3" />
              <path
                d={`M90 ${62 + i * 24} C130 ${62 + i * 24} 120 134 166 134`}
              />
            </g>
          ))}
          {['Fake', 'Hate', 'Target', 'Severity'].map((v, i) => (
            <g key={v}>
              <path
                className="branch"
                d={`M278 134 C325 134 302 ${68 + i * 44} 338 ${68 + i * 44}`}
              />
              <circle cx="338" cy={68 + i * 44} r="3" />
              <rect x="346" y={52 + i * 44} width="92" height="32" rx="5" />
              <text x="392" y={73 + i * 44}>
                {v}
              </text>
            </g>
          ))}
          <rect x="164" y="50" width="114" height="168" rx="7" />
          {Array.from({ length: 112 }, (_, i) => (
            <rect
              className="unit"
              key={i}
              x={175 + (i % 8) * 12}
              y={59 + Math.floor(i / 8) * 11}
              rx="1"
              width="8"
              height="7"
              opacity={0.19 + 0.75 * Math.pow(Math.sin(i * 53.82 + i * i), 4)}
            />
          ))}
        </svg>
      )}
      <a className="bar between" href="#research">
        Architecture schematic{' '}
        <span>
          Research <ArrowUpRight />
        </span>
      </a>
    </div>
  )
}
import { ArrowUpRight } from 'lucide-react'
export default function Hero() {
  const terminal = useRef()
  return (
    <section id="home">
      <div className="split">
        <div>
          <small className="status">Available for internships</small>
          <h1>{person.name}</h1>
          <h2>
            Software Engineer <em>&amp;</em> ML Researcher
          </h2>
          <p>
            I build speech interfaces and fraud detection systems, and study how
            language models interpret Hindi and English in the same sentence.
          </p>
          <div className="row">
            <a className="btn primary" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="btn" href={links.resume} download>
              <Download /> Résumé
            </a>
          </div>
        </div>
        <Model />
      </div>
      <div className="between meta">
        <div className="row">
          <span>
            <GraduationCap />
            CSE · NIT Srinagar
          </span>
          <span>
            <MapPin />
            India
          </span>
        </div>
        <div className="row">
          <a href={links.github}>
            <Github /> GitHub
          </a>
          <a href={links.linkedin}>
            <Linkedin /> LinkedIn
          </a>
          <button
            onClick={() => {
              terminal.current.showModal()
              terminal.current.querySelector('input').focus()
            }}
          >
            <Terminal /> Terminal
          </button>
        </div>
      </div>
      <dialog aria-label="Portfolio terminal" ref={terminal}>
        <div className="between">
          Portfolio terminal
          <button
            aria-label="Close terminal"
            onClick={() => terminal.current.close()}
          >
            <X />
          </button>
        </div>
        <Console />
      </dialog>
    </section>
  )
}
