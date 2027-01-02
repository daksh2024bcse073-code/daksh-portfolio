import {useState,useRef} from 'react'
import {ArrowDownRight, ArrowDown, X, Download, Github, Linkedin, Terminal, CornerDownLeft} from 'lucide-react'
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
      e.currentTarget.closest("dialog").close(); location.hash=cmd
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
  const terminal=useRef(null)
  return <section id="home" className="intro-stage">
    <div className="intro-inner wrap">
      <div className="identity">
        <div className="availability"><i/> Available for internships</div>
        <h1>{person.name.split(" ")[0]}<br/><em>{person.name.split(" ")[1]}</em></h1>
        <p>Software engineer &amp; ML researcher</p>
        <div className="bio">I study computer science at NIT Srinagar and build software that understands speech, detects fraud and analyzes multilingual text.</div>
        <div className="hero-links">
          <a className="btn-primary" href="#projects">Explore work <ArrowDownRight size={18}/></a>
          <a href={links.resume} download><Download size={17}/> Résumé</a>
        </div>
      </div>
      <figure><Field/><figcaption>01 / Neural mesh <span>Drag to rotate ↔</span></figcaption></figure>
    </div>
    <div className="base wrap">
      <a href="#projects"><ArrowDown size={16}/> Scroll to explore</a>
      <button aria-label="Open terminal" onClick={()=>{terminal.current.showModal();terminal.current.querySelector("input").focus()}}><Terminal size={17}/> Terminal</button>
      <a href={links.github} aria-label="GitHub"><Github size={20}/></a>
      <a href={links.linkedin} aria-label="LinkedIn"><Linkedin size={20}/></a>
    </div>
    <dialog ref={terminal} aria-label="Portfolio terminal" onClick={e=>{if(e.target===terminal.current)terminal.current.close()}}>
      <button aria-label="Close terminal" onClick={()=>terminal.current.close()}><X/></button><Console/>
    </dialog>
  </section>
}
