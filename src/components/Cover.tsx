import { CodeXml, FileText, FolderClosed, ArrowUpRight, BrainCircuit, Database, Github, Linkedin } from "lucide-react";

export default function Cover({id}:{id:string}) {
  return <div className={'cover cover-'+id} aria-hidden={id==='eve'?undefined:true}>
    {id==='eve' && <><div className="tile-photo"/><small>Inventory intelligence </small><b>EVE</b></>}
    {id==='friday' && <>
      <svg viewBox="0 0 500 300">
        {Array.from({length:30},(_,i)=><ellipse key={i} cx={313+i*2} cy={149+i*.5} rx={82+i*.42} ry={136-i} fill="none" stroke="currentColor" strokeWidth="1.9" transform={`rotate(${i*5.2} 340 150)`}/>)}
      </svg><b>Friday<span>.</span></b><small>Adaptive study planner</small>
    </>}
    {id==='slayers' && <><div className="tile-photo"/><b>SLAYERS</b><small>Visual research engine</small></>}
    {id==='nasa-space-apps' && <>
      <b>SPACE APPS</b><img src="/assets/orbit.webp" alt=""/><small>NASA &nbsp; / &nbsp; 2025</small>
    </>}
    {id==='about' && <>
      <b>Hi, I’m Dev.</b>
      <div className="mini-stack">{Array.from({length:9},(_,i)=><i key={i} style={{transform:`rotate(${i*14}deg)`}}/>)}</div>
      <small>Backend &amp; AI Engineer<br/>IIT Patna, India</small>
    </>}
    {id==='journey' && <><div className="tile-photo"/><b>My Journey</b><small>2025 — Present</small></>}
    {id==='skills' && <><small>Technical toolkit</small>
      <div className="folders">{[CodeXml,Database,BrainCircuit].map((Icon,i)=><div key={i}>
        <FolderClosed fill={['#8eb8ff','#ffc564','#fa9f9a'][i]} strokeWidth={1.1}/><Icon/>{['Code','Data','AI'][i]}</div>)}</div>
    </>}
    {id==='resume' && <><div className="paper"><FileText/><b>Devottam<br/>Kumar</b><i/><i/><i/><i/></div><small>Résumé / PDF</small></>}
    {id==='building' && <><div className="tile-photo"/><small>In development</small><b>Inside<br/>FRIDAY</b></>}
    {id==='certificates' && <><img loading="lazy" src="/certificates/nasa-certificate.png" alt=""/><small>Credentials</small></>}
    {id==='contact' && <><ArrowUpRight/><b>Let’s talk.</b><small>Open to projects</small></>}
    {id==='links' && <><small>Find me online</small><div><Github/><Linkedin/></div></>}
  </div>
}
