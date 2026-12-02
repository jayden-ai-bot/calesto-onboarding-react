import React, { useState } from 'react';
import { agents, colors, iphoneURL, mcpURL, sampleLists, sources } from './data';
import { Picture } from './Visuals';
import qr from './assets/iphone-qr.png';

export function SignIn({ page, go, name, setName }) {
  if (page === 'inbox') return <button className="primary full" onClick={() => go('name')}>Open demo link</button>;
  if (page === 'name') return <form className="form-stack" onSubmit={e => {e.preventDefault(); go('appearance');}}>
    <input aria-label="Display name" placeholder="Display name" value={name} maxLength={60} onChange={e => setName(e.target.value)}/>
    <button className="primary full">Continue</button>
  </form>;
  return <div className="sign-form">
    <button className="social" onClick={() => go('name')}><Picture name="GoogleLogo"/>Continue with Google</button>
    <button className="social apple" onClick={() => go('name')}><Picture name="AppleMark"/>Continue with Apple</button>
    <div className="divider">or use your email</div>
    <input aria-label="Sample email" value="alex@example.com" readOnly/>
    <button className="primary full" onClick={() => go('inbox')}>Preview email sign-in</button>
    <small>Local demo · All sign-in options use a sample account.</small>
  </div>;
}
export function Appearance({ theme, setTheme, accent, setAccent, custom, setCustom }) {
  return <div className="appearance">
    <div className="theme-options" role="group" aria-label="Theme">{['system','light','dark'].map(mode =>
      <button key={mode} className="theme-choice" aria-label={mode+' theme'} aria-pressed={theme === mode} onClick={() => setTheme(mode)}>
        <span className={'theme-sample '+mode}><i/><b>●●●</b></span>
      </button>)}</div>
    <div className="color-options" role="group" aria-label="Accent color">{colors.map(([label,value]) =>
      <button key={label} aria-label={label} aria-pressed={accent === value && !custom} style={{'--swatch':value}} onClick={() => {setCustom(false);setAccent(value);}}/>)}
      <label className={'custom-color '+ (custom ? 'selected' : '')}><input type="color" aria-label="Custom accent" value={accent}
        onChange={e => {setCustom(true);setAccent(e.target.value);}}/></label>
    </div>
  </div>;
}
function ServiceRow({ label, icon, note, ...props }) {
  return <button className="service" {...props}><span className="service-icon"><Picture name={icon}/></span>
    <span className="service-label"><strong>{label}</strong>{note && <small>{note}</small>}</span></button>;
}
export function Sources({ choose }) {
  return <div className="rows">{sources.map(([label,icon,note]) => <ServiceRow key={label} label={label} icon={icon}
    note={note || 'Import from your account'} disabled={label === 'Amie'} onClick={() => choose(label)}/>)}</div>;
}
export function ImportPreview({ selected, toggle, back }) {
  return <div className="form-stack">{sampleLists.map(name => <label className="sample-option" key={name}>
    <input type="checkbox" checked={selected.includes(name)} onChange={() => toggle(name)}/>{name}</label>)}
    <button className="text-link" onClick={back}>Change source</button></div>;
}
export function Lists({ lists, selected, toggle, add }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  function submit(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    add(draft.trim()); setDraft(''); setAdding(false);
  }
  return <div className="list-setup"><div className="chips">
    {lists.map(([icon,name]) => <button key={name} aria-pressed={selected.includes(name)} onClick={() => toggle(name)}>
      <span>{icon}</span>{name}</button>)}
    <button className="add-chip" aria-expanded={adding} onClick={() => setAdding(!adding)}>+　Add your own</button>
  </div>
    {adding && <form onSubmit={submit} className="new-list">
      <input aria-label="List name" placeholder="List name" maxLength={60} autoFocus value={draft} onChange={e => setDraft(e.target.value)}/>
      <button disabled={!draft.trim()}>Add</button><button type="button" aria-label="Cancel new list" onClick={() => setAdding(false)}>×</button>
    </form>}
    <small aria-live="polite">{selected.length} {selected.length === 1 ? 'list' : 'lists'} selected</small>
  </div>;
}
export function Connections({ selected, select }) {
  const [copyState,setCopyState] = useState('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(mcpURL);
      setCopyState('copied');
    } catch {
      setCopyState('select');
    }
  }
  return <><div className="server">
    {copyState === 'select' ? <input aria-label="Select and copy the MCP URL" value={mcpURL} readOnly autoFocus onFocus={e => e.target.select()}/> :
      <button aria-label="Copy MCP URL" onClick={copy}>{mcpURL} <b aria-hidden="true">{copyState === 'copied' ? '✓' : '⧉'}</b></button>}
    {copyState === 'copied' && <span className="sr" role="status">Copied</span>}
  </div><div className="rows">{agents.map(([name,icon]) => <React.Fragment key={name}>
    <ServiceRow label={name} icon={icon} aria-expanded={selected === name} onClick={() => select(selected === name ? '' : name)}/>
    {selected === name && <p className="agent-tip">In {name}, use the server URL above to add Calesto as an MCP connection.</p>}
  </React.Fragment>)}</div></>;
}
export function Mobile() {
  return <div className="qr-card"><img src={qr} alt="QR code for the Calesto iPhone app"/>
    <span>Point your iPhone camera at the code</span><a href={iphoneURL} target="_blank" rel="noreferrer">www.calesto.app/iphone</a></div>;
}
