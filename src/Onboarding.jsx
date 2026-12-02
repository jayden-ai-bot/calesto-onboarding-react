import React, { useCallback, useEffect, useRef, useState } from 'react';
import { art, colors, headings, presets, stepNames, stopIndex, stops } from './data';
import { Intro, VisualPane, useReducedMotion } from './Visuals';
import { Appearance, Connections, ImportPreview, Lists, Mobile, SignIn, Sources } from './Setup';
import './onboarding.css';

const toggleItem = (items,item) => items.includes(item) ? items.filter(i => i !== item) : [...items,item];

function Tour({ replay, soundAllowed }) {
  const [intro,setIntro] = useState(true);
  const [trail,setTrail] = useState(['agents']);
  const [theme,setTheme] = useState('system');
  const [accent,setAccent] = useState(colors[0][1]);
  const [custom,setCustom] = useState(false);
  const [source,setSource] = useState('');
  const [imports,setImports] = useState([]);
  const [lists,setLists] = useState(presets);
  const [selected,setSelected] = useState(presets.slice(0,3).map(([,name]) => name));
  const [name,setName] = useState('');
  const [agent,setAgent] = useState('');
  const headingRef = useRef(null);
  const reduced = useReducedMotion();
  const page = trail[trail.length - 1];
  const active = stopIndex(page);
  const finishIntro = useCallback(() => setIntro(false), []);
  const go = target => setTrail(prev => prev[prev.length - 1] === target ? prev : [...prev,target]);
  const back = () => setTrail(prev => prev.length > 1 ? prev.slice(0,-1) : prev);
  const jump = index => setTrail(stops.slice(0,index+1));
  useEffect(() => {
    if (!intro) headingRef.current?.focus({preventScroll:true});
  }, [intro,page]);

  function chooseSource(label) {
    setSource(label); setImports(['Inbox','Projects']); go('importPreview');
  }
  function addList(value) {
    const existing = lists.find(([,label]) => label.toLowerCase() === value.toLowerCase());
    if (!existing) setLists(prev => [...prev,['📁',value]]);
    const label = existing?.[1] || value;
    setSelected(prev => prev.includes(label) ? prev : [...prev,label]);
  }

  const next = {
    agents: 'calendar', calendar: 'oneApp', oneApp: 'signIn', appearance: 'sources', sources: 'lists',
    importPreview: imports.length ? 'connect' : 'lists', lists: 'connect', connect: 'mobile', mobile: 'finished'
  }[page];
  const label = { sources:'Start from scratch', importPreview:imports.length ? 'Import selected lists' : 'Continue without importing',
    mobile:'Start Calesto',finished:'Replay onboarding' }[page] || 'Continue';
  const [eyebrow,title,description] = page === 'finished' ?
    ['', name.trim() ? 'You’re all set, '+name.trim() : 'You’re all set', 'You’ve reached the end of the local onboarding demo.'] :
    page === 'importPreview' ? ['', 'Here’s what we found', 'Sample lists from '+source+'. Untick anything you’d rather leave behind.'] : headings[page];
  const items = page === 'importPreview' ? imports.map(n => ['📁',n]) : lists.filter(([,n]) => selected.includes(n));
  const longPage = page === 'sources' || page === 'connect';

  function keyboard(event) {
    if (event.key === 'Enter' && event.target === headingRef.current && next) {
      event.preventDefault();
      go(next);
    }
    if (event.key === 'ArrowLeft' && (event.metaKey || event.ctrlKey) && trail.length > 1) {
      event.preventDefault();
      back();
    }
  }

  return <main className="calesto-tour" onKeyDown={keyboard} data-theme={theme} style={{'--accent-color':accent,'--reeds':'url("'+art('OnboardingReedsBackground')+'")'}}>
    {intro ? <Intro finish={finishIntro} reduced={reduced} soundAllowed={soundAllowed}/> : <>
      <VisualPane page={page} name={name.trim()} items={items} reduced={reduced}/>
      <section className="control-pane" aria-label="Onboarding">
        {page !== 'finished' && <nav className="progress-nav" aria-label="Onboarding steps">
          {trail.length > 1 && <button className="back" aria-label="Back" onClick={back}>‹</button>}
          <div className="dots">{stops.map((id,index) => <button key={id} aria-label={'Step '+(index+1)+': '+stepNames[index]}
            aria-current={index === active ? 'step' : undefined} onClick={() => jump(index)}><i/></button>)}</div>
        </nav>}
        <div key={page} className={'page-body '+(longPage ? 'long-page' : '')} data-page={page}>
          <header className="page-heading">
            {page === 'finished' && <span className="finish-check" aria-hidden="true">✓</span>}
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 tabIndex="-1" ref={headingRef}>{title}</h1><p className="description">{description}</p>
          </header>
          {['signIn','name','inbox'].includes(page) && <SignIn {...{page,go,name,setName}}/>}
          {page === 'appearance' && <Appearance {...{theme,setTheme,accent,setAccent,custom,setCustom}}/>}
          {page === 'sources' && <Sources choose={chooseSource}/>}
          {page === 'importPreview' && <ImportPreview selected={imports} toggle={n => setImports(prev => toggleItem(prev,n))} back={back}/>}
          {page === 'lists' && <Lists {...{lists,selected}} toggle={n => setSelected(prev => toggleItem(prev,n))} add={addList}/>}
          {page === 'connect' && <Connections selected={agent} select={setAgent}/>}
          {page === 'mobile' && <Mobile/>}
        </div>
        {(next || page === 'finished') && <footer><button className="primary" onClick={page === 'finished' ? replay : () => go(next)}>{label}</button></footer>}
      </section>
    </>}
  </main>;
}

export default function CalestoOnboarding() {
  const [run,setRun] = useState(0);
  return <Tour key={run} soundAllowed={run > 0} replay={() => setRun(prev => prev+1)}/>;
}
