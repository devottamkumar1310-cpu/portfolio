import { useRef } from 'react';
import { type MotionStyle, motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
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
  const progress = useTransform(scrollYProgress, [0, .08, .9, 1], [0, 0, 1, 1]);
  const factsOpacity = useTransform(progress, [.85, 1], [0, 1]);
  return <section className="introduction">
    <div id="about" className="aperture" ref={section}>
      <div className="arch-scene">
        <motion.div className="arch" aria-hidden="true" style={{"--shrink":reduced ? 1 : progress} as MotionStyle}/>
        <div className="arch-copy">
          <p className="kicker">Introduction</p>
          <h2>About Me</h2>
          <p>{bio.subtitle}</p>
          <span className="signature">Devottam</span>
        </div>
        <motion.div className="facts" style={{opacity: reduced ? 1 : factsOpacity}}>
          {facts.map(([value,label])=><div className="fact" key={value}>
            <strong>{value}</strong><span className="kicker">{label}</span>
            <svg aria-hidden="true" viewBox="0 0 125 55"><path d="M0 2H52L120 50" fill="none" stroke="currentColor"/><circle cx="120" cy="50" r="3" fill="currentColor"/></svg>
          </div>)}
        </motion.div>
      </div>
    </div>
    <div className="story">
      <div><h3 className="kicker">My Journey</h3><p>{bio.aboutText}</p></div>
      <div><h3 className="kicker">Current Focus Areas</h3>
        <ul>{bio.currentFocus.map(f=><li key={f}>{f}</li>)}</ul>
      </div>
    </div>
  </section>
}
