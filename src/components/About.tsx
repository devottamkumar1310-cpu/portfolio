import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { BIO_SUMMARY as bio } from '../data';

const facts = [
  [bio.institution,'Institution'],
  ['B.Sc.','Computer Science & Data Analytics'],
  [bio.expectedGraduation,'Expected graduation'],
  ['FRIDAY','Currently building']
];

export default function About(){
  const section = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({target:section,offset:['start start','end end']});
  const scale = useTransform(scrollYProgress,[0,.52,.91,1],[3.3,1.42,1,1]);
  return <section className="introduction">
    <div className="aperture" ref={section}>
      <div className="arch-scene">
        <motion.div className="arch" style={{scale:reduced?1:scale}}/>
        <div className="arch-copy">
          <p className="kicker">Introduction</p>
          <h2>About Me</h2>
          <p>{bio.subtitle}</p>
          <span className="signature">Devottam</span>
        </div>
        <div className="facts">
          {facts.map(([value,label])=><div className="fact" key={value}>
            <strong>{value}</strong><span className="kicker">{label}</span>
            <svg aria-hidden="true" viewBox="0 0 125 55"><path d="M0 2H52L120 50" fill="none" stroke="currentColor"/><circle cx="120" cy="50" r="3" fill="currentColor"/></svg>
          </div>)}
        </div>
      </div>
      <div id="about" className="arch-anchor"/>
    </div>
    <div className="story">
      <div><h3 className="kicker">My Journey</h3><p>{bio.aboutText}</p></div>
      <div><h3 className="kicker">Current Focus Areas</h3>
        <ul>{bio.currentFocus.map(f=><li key={f}>{f}</li>)}</ul>
      </div>
    </div>
  </section>
}
