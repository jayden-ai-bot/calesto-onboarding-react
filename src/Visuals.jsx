import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { art } from './data';
import gather from './assets/gather.mp3';

export function Picture({ name, ...props }) {
  return <img alt="" draggable="false" src={art(name)} {...props}/>;
}
export function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const change = () => setReduced(media.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  return reduced;
}

const mark = ['.........X.........','........XXX........','.......XXXXX.......','......XXXX.XX......','.....XXXX..XXX.....',
  '....XXXX..XXXXX....','...XXXX..XXXXXXX...','..XXXX..XXX.XXXXX..','.XXXX..XXX..XXXXXX.','XXXX..XXX..XXXXXXXX'];
function PixelMark({ animate = false }) {
  return <div className={'pixel-mark' + (animate ? ' assembling' : '')} aria-hidden="true">
    {mark.flatMap((line, y) => [...line].map((c, x) => c === 'X' &&
      <i key={x + '-' + y} style={{left: x / 19 * 100 + '%', top: y * 10 + '%',
        '--dx': (x - 9) * 5 + 'px','--dy': ((y * 41 + x * 17) % 29 - 14) * 4 + 'px',
        '--wait': (x * 17 + y * 41) % 29 * 12 + 'ms'}}/>))}
  </div>;
}
export function Intro({ finish, reduced, soundAllowed }) {
  useEffect(() => {
    const timer = setTimeout(finish, reduced ? 380 : 2900);
    let audio;
    if (!reduced && soundAllowed) {
      audio = new Audio(gather);
      audio.volume = 0.22;
      audio.play().catch(() => {});
    }
    const escape = event => { if (event.key === 'Escape') finish(); };
    window.addEventListener('keydown', escape);
    return () => { clearTimeout(timer); audio?.pause(); window.removeEventListener('keydown', escape); };
  }, [finish, reduced, soundAllowed]);
  return <section className="intro scenery" aria-label="Calesto introduction">
    <div className="lockup intro-lockup"><PixelMark animate={!reduced}/><span>Calesto 1.0</span></div>
    <button onClick={finish} className="skip">Skip intro</button>
  </section>;
}

function AgentScene({ reduced }) {
  const [phase, setPhase] = useState(reduced ? 4 : 0);
  useEffect(() => {
    if (reduced) { setPhase(4); return; }
    const delays = [1850, 1100, 1100, 1100, 2600];
    const timer = setTimeout(() => setPhase(p => (p + 1) % 5), delays[phase]);
    return () => clearTimeout(timer);
  }, [phase, reduced]);
  const steps = ['Reading the thread','Drafting the reply','Saving the draft in Gmail'];
  return <div className="agent-scene">
    <div className="mock-card mail-card">
      <div className="mail-top"><i className={'todo-box ' + (phase ? 'active' : '')}/><strong>Reply to Sarah’s email</strong>
        <span className="app-badge"><Picture name="GmailLogo"/></span>
        {phase === 0 ? <button className="delegate" onClick={() => setPhase(1)}>✳ Delegate</button> :
          <span className="status">{phase === 4 ? 'Done' : 'Working…'}</span>}
      </div>
      {phase > 0 && phase < 4 && <div className="agent-progress">
        <div className="agent-line"><span className="app-badge"><Picture name="ClaudeLogo"/></span><b>Claude</b></div>
        {steps.slice(0,phase).map((s,i) => <div className="agent-line check-line" key={s}><i className={'todo-box active ' + (i + 1 < phase ? 'checked' : '')}/>{s}</div>)}
      </div>}
      {phase === 4 && <div className="draft"><b>Gmail · Draft</b><p>To <span>sarah@acme.com</span></p><p>Subject <span>Q3 report</span></p><small>Drafted by Claude</small></div>}
    </div>
    {phase > 0 && <p className="caption"><b>✳</b> {phase === 4 ? 'Drafted by Claude' : 'Working in the background'}</p>}
  </div>;
}
function CalendarScene({ reduced }) {
  const [phase, setPhase] = useState(reduced ? 4 : 0);
  useEffect(() => {
    if (reduced) { setPhase(4); return; }
    const timer = setTimeout(() => setPhase(p => (p + 1) % 5), phase === 4 ? 3500 : 520);
    return () => clearTimeout(timer);
  }, [phase,reduced]);
  const events = [['Team standup','','purple'],['Break','','blue'],['Focus · Q3 report','10:00 – 12:00','orange'],['Lunch with Keos','12:00 – 13:00','blue']];
  return <div className="schedule-scene"><div className="mock-card schedule">
    <div className="schedule-head"><strong>Thursday</strong><small>Oct 12</small><span className="app-badge"><Picture name="GoogleCalendarLogo"/></span></div>
    <div className="hours">{Array.from({length:8}, (_,i) => <div key={i}><span>{i+9}:00</span><i/></div>)}</div>
    <div className="events">{events.map(([title,time,color],i) => <div key={title} className={'event '+color + (i < phase ? ' visible' : '')}>
      <b>{title}</b>{time && <small>{time}</small>}</div>)}</div>
  </div><p className="caption"><b>✳</b> {phase === 4 ? 'Focus time protected before the deadline' : 'Planning your deep work'}</p></div>;
}
function IconScene() {
  return <div className="icons-scene">{['Burst','Calendar','Calesto','Checkbox','Power'].map((name,i) =>
    <Picture key={name} name={'OnboardingAppIcon'+name} className={i === 2 ? 'main-icon' : 'satellite'} style={{'--x':(i-2)*51+'px'}}/>)}</div>;
}
function Device({ type }) {
  return <div className={'device device-'+type}><Picture name={'OnboardingScreenshot'+type}/><i/></div>;
}
function Sidebar({ items, name }) {
  return <div className="side-mock"><div className="side-head"><b>?</b>Personal <small>⌕</small></div>
    {[['☑','Tasks'],['▦','Calendar'],['▥','Analytics'],['⌄','More']].map(([icon,label]) =>
      <div key={label} className="side-nav"><i>{icon}</i>{label}</div>)}
    <small>Lists</small><div className="side-list">{[['🔥','Getting Started'],...items].map(([icon,label],i) =>
      <div key={i}><span>{icon}</span><strong>{label}</strong><em>New</em></div>)}</div>
    <div className="side-foot"><span>◉</span>{name || 'You'}<small>⚙</small></div>
  </div>;
}
export function VisualPane({ page, items, name, reduced }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  const sidebar = ['lists','importPreview'].includes(page);
  const hasArt = ['agents','calendar','oneApp','appearance','mobile'].includes(page) || sidebar;
  useLayoutEffect(() => {
    const el = ref.current;
    const update = () => {
      const {width,height} = el.getBoundingClientRect();
      const compact = width / height > 1.2;
      const sceneHeight = page === 'calendar' || sidebar ? 262 : 220;
      setScale(Math.min(width / 402, height / (compact ? sceneHeight : 545)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [page, sidebar]);
  return <section ref={ref} className={'visual scenery picture-'+page} aria-label="Product preview">
    {hasArt && <Picture className="brand" name="BrandMark"/>}
    <div className="scene-frame" style={{'--scale':scale}}><div className="scene-content" key={page}>
      {page === 'agents' ? <AgentScene reduced={reduced}/> : page === 'calendar' ? <CalendarScene reduced={reduced}/> :
       page === 'oneApp' ? <IconScene/> : page === 'appearance' ? <Device type="Mac"/> :
       page === 'mobile' ? <><Device type="IPad"/><Device type="IPhone"/></> : sidebar ? <Sidebar items={items} name={name}/> :
       <div className="lockup"><PixelMark/><span>Calesto 1.0</span></div>}
    </div></div>
  </section>;
}
