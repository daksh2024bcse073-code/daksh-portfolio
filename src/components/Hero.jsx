import {useState} from 'react'
import {ArrowDownRight, Download, Github, Linkedin, Terminal, CornerDownLeft} from 'lucide-react'
import {links,person} from '../data/profile'
import Field from './Field'

function Console(){
  const [answer,setAnswer]=useState('')
  function run(e){
    e.preventDefault()
    const input=e.currentTarget.elements.command
    const cmd=input.value.trim().toLowerCase()
    input.value=''
    const sections=['projects','research','skills','contact','about','internships']
    if(sections.includes(cmd)){
      location.hash=cmd
      setAnswer('Opened '+cmd)
    } else if(cmd==='whoami') setAnswer(person.name+' / '+person.branch+' / '+person.college)
    else if(cmd==='clear')setAnswer('')
    else setAnswer((cmd==='help'?'':'Try help. ') + ['whoami',...sections,'clear'].join(' · '))
  }
  return <form onSubmit={run} className="shell">
    <div className="command-row"><Terminal size={17}/> <span>daksh ~</span>
      <input aria-label="Portfolio command" name="command" placeholder="Type help and press Enter" autoComplete="off" autoCapitalize="none"/>
      <button aria-label="Run command"><CornerDownLeft size={17}/></button>
    </div>
    <output>{answer}</output>
  </form>
}

export default function Hero(){
  return <section id="home" className="intro-stage">
    <div className="intro-inner">
      <div className="identity">
        <div className="availability"><i/> Available for internships</div>
        <h1>Daksh<br/><em>Sharma</em></h1>
        <p>Software engineer &amp; ML researcher</p>
        <div className="bio">I study computer science at NIT Srinagar and build software that understands speech, detects fraud and analyzes multilingual text.</div>
        <div className="hero-links">
          <a className="btn-primary" href="#projects">Explore work <ArrowDownRight size={18}/></a>
          <a href={links.resume} download><Download size={17}/> Résumé</a>
          <a href={links.github} aria-label="GitHub"><Github size={21}/></a>
          <a href={links.linkedin} aria-label="LinkedIn"><Linkedin size={21}/></a>
        </div>
        <Console/>
      </div>
      <figure><Field/><figcaption>01 / Neural mesh <span>Drag to rotate ↔</span></figcaption></figure>
    </div>
  </section>
}
