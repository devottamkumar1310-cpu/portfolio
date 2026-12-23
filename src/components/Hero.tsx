import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BIO_SUMMARY as bio } from '../data';
import Cover from './Cover';

// Change the transparent cutout here once Dev supplies his portrait.
const portrait = '/assets/orbit.webp';
const frames = [
  ['building','/projects/friday','Inside FRIDAY'],
  ['slayers','/projects/slayers','SLAYERS'],
  ['friday','/projects/friday','FRIDAY'],
  ['journey','/#journey','My journey'],
  ['eve','/projects/eve','EVE'],
  ['nasa-space-apps','/projects/nasa-space-apps','NASA Space Apps'],
  ['live','/projects/eve','EVE product preview'],
  ['skills','/#skills','Technical skills']
];

function ProjectReel(){
  const reel = useRef<HTMLDivElement>(null);
  const progress = useRef(.25);
  const [paused,setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(()=>{
    const rail = reel.current!;
    const slides = Array.from(rail.children) as HTMLElement[];
    const half = slides.length / 2;
    let raf = 0, last = 0, width = 0, step = 0, inside = true;
    const canHover = matchMedia("(hover: hover)");
    const play = !reduced && !paused;
    function tick(time:number) {
      raf = 0;
      if (play && last && !(canHover.matches && rail.matches(':hover'))) progress.current += Math.min(50,time-last)/4700;
      last=time;
      slides.forEach((slide,i)=>{
        const u = (i + progress.current + half) % slides.length - half;
        const x = step*u*(1+.022*u*u);
        const angle = -u*10;
        const size = 1+.061*u*u;
        slide.style.transform = `translate(-50%,-50%) translate3d(${x}px,0,0) perspective(${width*.41}px) rotateY(${angle}deg) scale(${size})`;
      });
      if(play && inside && !document.hidden) raf=requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(raf);
      last=0;
      width=rail.clientWidth;
      step=width/(width<700 ? 3.3 : 6.4);
      slides.forEach(slide=>{slide.style.width=step*.946+'px'});
      tick(0);
    }
    const observer=new IntersectionObserver(([entry])=>{inside=entry.isIntersecting;refresh()});
    observer.observe(rail);
    refresh();
    window.addEventListener('resize',refresh);
    document.addEventListener('visibilitychange',refresh);
    return ()=>{cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('resize',refresh);document.removeEventListener('visibilitychange',refresh)};
  },[paused,reduced]);
  return <>
    <div ref={reel} className="reel" aria-hidden="true">
      {frames.map(([id,url,label])=>
        <Link key={id} tabIndex={-1} to={url} title={label}>
          {id==='live'?<img src="/assets/eve_landing.png" alt=""/>:<Cover id={id}/>}
        </Link>)}
    </div>
    {!reduced && <button className="reel-toggle" onClick={()=>setPaused(!paused)}
      aria-label={paused?'Play project previews':'Pause project previews'}>
      {paused?<Play size={13}/>:<Pause size={13}/>}
    </button>}
  </>
}

export default function Hero(){
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:hero,offset:['start start','end start']});
  const y = useTransform(scrollYProgress,[0,1],['0%','15%']);
  const scale = useTransform(scrollYProgress,[0,1],[1,1.08]);
  return <section className="hero-scene" ref={hero} aria-label="Introduction">
    <ProjectReel/>
    <motion.div className="portrait" style={reduced?{}:{y,scale}}>
      <img src={portrait} alt="" fetchPriority="high"/>
    </motion.div>
    <div className="hero-title">
      <p className="kicker">Hi, I’m {bio.name}</p>
      <h1>Backend <span>&amp;</span><br/>AI Engineer</h1>
      <a className="work-link" href="#projects"><span><ArrowRight size={18}/></span>Explore My Work</a>
    </div>
    <div className="hero-copy">
      <p>“{bio.title}”</p>
      <span className="signature">Devottam</span>
      <div className="socials" id="links">
        <a href={bio.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>
        <a href={bio.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a>
      </div>
    </div>
  </section>
}
