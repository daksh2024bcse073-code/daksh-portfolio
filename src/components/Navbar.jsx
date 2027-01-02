import { useRef } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, person } from '../data/profile'

export default function Navbar(){
  const menu = useRef(null)
  return <header>
    <nav className="wrap">
      <a className="mark" href="#home" aria-label={person.name+' home'}>DS<span>.</span></a>
      <div className="quick">
        {navItems.filter(item=>['projects','about','skills','research'].includes(item.id)).map(item=>
          <a key={item.id} href={'#'+item.id}>{item.label}</a>)}
      </div>
      <a className="talk" href="#contact">Contact <ArrowUpRight size={16}/></a>
      <button aria-label="Open navigation" onClick={()=>menu.current.showModal()}><Menu/></button>
    </nav>
    <dialog ref={menu} aria-label="Navigation">
      <button aria-label="Close navigation" onClick={()=>menu.current.close()}><X/></button>
      {navItems.map(({id,label},i)=><a href={'#'+id} key={id} onClick={()=>menu.current.close()}><small>0{i+1}</small>{label}</a>)}
    </dialog>
  </header>
}
