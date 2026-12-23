import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, Pause, Play, LayoutGrid, List, Github, Linkedin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BIO_SUMMARY as bio, PROJECTS } from '../data';
import Cover from './Cover';
import About from './About';
import CurrentlyBuilding from './CurrentlyBuilding';
import Skills from './Skills';
import Timeline from './Timeline';

const tiles = [
  ['about','About me','Profile','1.36'],
  ['eve','EVE','Projects','1.67'],
  ['slayers','SLAYERS','Projects','1.25'],
  ['friday','FRIDAY','Projects','1.62'],
  ['journey','My journey','Profile','1.58'],
  ['nasa-space-apps','NASA Space Apps Challenge','Projects','1.3'],
  ['skills','Skills','Profile','1.7'],
  ['building','Currently building','Projects','1.25'],
  ['resume','Résumé','Profile','1.44','/resume'],
  ['certificates','Certificates','Profile','1.6','/certificates'],
  ['contact','Get in touch','Connect','1.52','/contact'],
  ['links','Social links','Connect','1.7']
];
const groups=['All','Projects','Profile','Connect'];
const related: Record<string,string> = {eve:'Inventory intelligence',slayers:'Visual research',friday:'Study planner','nasa-space-apps':'Hackathon',about:'IIT Patna',journey:'Timeline',building:'FRIDAY',skills:'Engineering',resume:'PDF',certificates:'Credentials',contact:'Contact',links:'Connect'};

function Preview({item,close,change}:{item:string[]; close:()=>void; change:(delta:number)=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [id,label]=item;
  const project=PROJECTS.find(p=>p.id===id);
  useEffect(()=>{
    const d=dialog.current!;
    const prior=document.body.style.overflow;
    d.showModal();
    document.body.style.overflow='hidden';
    return ()=>{d.close();document.body.style.overflow=prior};
  },[]);
  useEffect(()=>{dialog.current?.scrollTo(0,0)},[id]);
  return <dialog className="preview" ref={dialog} aria-label={label} onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{if(e.target===dialog.current) close()}}
    onKeyDown={e=>{if(e.key==='ArrowRight')change(1); if(e.key==='ArrowLeft')change(-1)}}>
    <div className="preview-frame">
      <div className="preview-bar"><span>{label}</span>
        <button onClick={()=>change(-1)} aria-label="Previous preview"><ChevronLeft/></button>
        <button onClick={()=>change(1)} aria-label="Next preview"><ChevronRight/></button>
        <button onClick={close} aria-label="Close preview"><X/></button>
      </div>
      <div key={id} className="preview-content">
        {project && <div className="project-preview">
          <Link to={'/projects/'+id} aria-label={id==='eve'?undefined:'Read '+label+' case study'}><Cover id={id}/></Link>
          <div>
            <span>{project.category} · {project.status}</span>
            <h2>{project.title}</h2>
            <h3>{project.tagline}</h3>
            <p>{project.description}</p>
            <p>{project.techStack.join(' · ')}</p>
            <Link className="primary-link" to={'/projects/'+id}>View case study <ArrowUpRight/></Link>
            <div className="study-actions">
              {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>}
              {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer">Live site <ArrowUpRight/></a>}
              {id==='nasa-space-apps' && <Link to="/certificates/nasa-space-apps">View certificate <ArrowUpRight/></Link>}
            </div>
          </div>
        </div>}
        {id==='about' && <><About/><Link className="primary-link" to="/projects">Explore My Work <ArrowUpRight/></Link></>}
        {id==='journey' && <Timeline/>}
        {id==='skills' && <Skills/>}
        {id==='building' && <><CurrentlyBuilding/><Link className="primary-link" to="/projects/friday">View FRIDAY <ArrowUpRight/></Link></>}
        {id==='links' && <div className="link-list"><h2>Find me online</h2>
          <a href={bio.github} target="_blank" rel="noreferrer"><Github/>GitHub <ArrowUpRight/></a>
          <a href={bio.linkedin} target="_blank" rel="noreferrer"><Linkedin/>LinkedIn <ArrowUpRight/></a>
          <a href={bio.emailHref}>{bio.email}<ArrowUpRight/></a></div>}
      </div>
    </div>
  </dialog>
}

export default function Hero(){
  const [search,setSearch]=useSearchParams();
  const [list,setList]=useState(false);
  const [paused,setPaused]=useState(false);
  const reduced=useReducedMotion();
  const group=groups.find(g=>g===search.get('filter'))||'All';
  const visible=tiles.filter(t=>group==='All'||t[2]===group);
  const previews=visible.filter(t=>!t[4]);
  const selected=previews.find(t=>t[0]===search.get('view'));
  const base=group==='All'?{}:{filter:group};
  const move=(delta:number)=>setSearch({...base,view:previews[(previews.indexOf(selected!)+delta+previews.length)%previews.length][0]},{replace:true});
  const grid=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(list)return;
    const observer=new ResizeObserver(entries=>{
      for(const entry of entries) (entry.target as HTMLElement).style.gridRowEnd='span '+Math.ceil(entry.contentRect.height+21);
    });
    for(const node of grid.current!.children) observer.observe(node);
    return ()=>observer.disconnect();
  },[list,group]);
  return <section className={'gallery'+(paused||selected?' paused':'')}>
    <div className="catalogue">
      <div><h1>{bio.title}</h1><p>{bio.institution} · {bio.educationDegree}</p></div>
      <div className="external"><a href={bio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a><a href={bio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a></div>
    </div>
    <div className="toolbar">
      <div className="filters">{groups.map(g=><button key={g} aria-pressed={group===g} onClick={()=>setSearch(g==='All'?{}:{filter:g})}>
        {g}<sup>{g==='All'?tiles.length:tiles.filter(t=>t[2]===g).length}</sup></button>)}</div>
      <div className="display-tools">
        {!reduced && !list && <button aria-label={paused?'Play animations':'Pause animations'} onClick={()=>setPaused(!paused)}>{paused?<Play/>:<Pause/>}</button>}
        <button aria-label="Grid view" aria-pressed={!list} onClick={()=>setList(false)}><LayoutGrid/></button>
        <button aria-label="List view" aria-pressed={list} onClick={()=>setList(true)}><List/></button>
      </div>
    </div>
    <div className={list?'tile-list':'tile-grid'} ref={grid} key={group+String(list)}>
      {visible.map(([id,title,,ratio,url],i)=><motion.div key={id}
        initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.4,delay:i*.033}}>
        <Link className="tile" to={url||{search:'?'+new URLSearchParams({...base,view:id})}} aria-haspopup={url?undefined:'dialog'}>
          <div className="art" style={{aspectRatio:ratio}}><Cover id={id}/><span className="launch"><ArrowUpRight/></span></div>
          <div className="caption"><span>{title}</span><small>{related[id]}</small></div>
        </Link>
      </motion.div>)}
    </div>
    {selected && <Preview item={selected} close={()=>setSearch(base,{replace:true})} change={move}/>}
  </section>
}
