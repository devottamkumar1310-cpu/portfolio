import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MapPin, ArrowUpRight } from "lucide-react";
import { BIO_SUMMARY as bio } from "../data";

export default function Header({currentTab}:{currentTab:string}) {
  const [open,setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(()=>setOpen(false),[location]);
  const home = currentTab === 'home';
  return <header className={'masthead print:hidden'+(home?' landing-head':'')} onKeyDown={e=>{
    if(e.key==='Escape'){setOpen(false); trigger.current?.focus()}
  }}>
    <Link to="/" className="wordmark" aria-label={bio.name+' — Home'}>
      <svg width="29" height="29" viewBox="0 0 40 40" aria-hidden="true">
        {Array.from({length:6},(_,i)=><path key={i} d="M20 0Q22 17 26 20Q22 23 20 40Q18 23 14 20Q18 17 20 0" fill="currentColor" transform={`rotate(${30*i} 20 20)`}/>)}
      </svg>{bio.name}.
    </Link>
    <div className="head-info">
      <Link to="/contact"><i/>Open to projects</Link>
      <span><MapPin size={14}/> {bio.institution} student</span>
    </div>
    <button className="nav-trigger" ref={trigger} onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-controls="navigation" aria-expanded={open}>
      {open?<X/>:<Menu/>}
    </button>
    <nav id="navigation" data-open={open} aria-label="Main" onClick={()=>setOpen(false)}>
      {!home && <Link to="/">Home</Link>}
      {home && <a href="#about">About</a>}
      {home ? <a href="#projects">Work</a> : <Link to="/projects" aria-current={currentTab==='projects'?'page':undefined}>Projects</Link>}
      <Link to="/certificates" aria-current={currentTab==='certificates'?'page':undefined}>Certificates</Link>
      <Link to="/resume" aria-current={currentTab==='resume'?'page':undefined}>Resume</Link>
      {home ? <a href="#contact">Contact</a> : <Link to="/contact" aria-current={currentTab==='contact'?'page':undefined}>Contact <ArrowUpRight size={15} className="ml-2"/></Link>}
    </nav>
  </header>
}
