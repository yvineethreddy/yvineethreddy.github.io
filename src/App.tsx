import React, { useEffect, useState } from 'react'
import { experienceData, projectsData, skillsData } from './data'
import './styles.css'

const links = [
  ['About', '#about'], ['Experience', '#experience'], ['Work', '#projects'], ['Stack', '#skills'], ['Contact', '#recruiter']
]
const github = 'https://github.com/yvineethreddy'
const linkedin = 'https://linkedin.com/in/vineeth-reddy-y'
const email = 'mailto:yadanaparthivineethreddy@gmail.com'
const resume = '/vineeth_resume.pdf'
const diagrams = [
  ['REST API', 'Spring Boot', 'AlloyDB', 'Pub/Sub', 'Spring Batch', 'GKE'],
  ['Application', 'Spring Boot', 'Docker', 'CI/CD', 'Kubernetes', 'Logs'],
  ['React UI', 'Java service', 'Business logic', 'OIDC', 'SSO', 'AWS']
]
function SectionTitle({ number, label, title, description }: {number:string; label:string; title:string; description?:string}) {
  return <div className="section-head"><div className="eyebrow"><span>{number}</span> / {label}</div><h2>{title}<span className="accent">.</span></h2>{description && <p>{description}</p>}</div>
}
function Architecture({ index }: {index:number}) {
  const nodes = diagrams[index]
  return <div className="architecture" aria-label={'Illustrative architecture: '+nodes.join(', ')}>
    <div className="diagram-head"><span><i className="status-dot"/> SYSTEM MAP</span><span>0{index+1} / CONCEPTUAL</span></div>
    <div className="diagram-grid">
      <div className="diagram-node"><small>01 / ENTRY</small>{nodes[0]}</div><span className="arrow" aria-hidden="true">→</span>
      <div className="diagram-node active-node"><small>02 / CORE</small>{nodes[1]}</div><span className="arrow" aria-hidden="true">→</span>
      <div className="diagram-node"><small>03 / LAYER</small>{nodes[2]}</div>
      <div className="diagram-down" aria-hidden="true">↓</div>
      <div className="diagram-node"><small>04 / INTEGRATE</small>{nodes[3]}</div><span className="arrow" aria-hidden="true">→</span>
      <div className="diagram-node"><small>05 / PROCESS</small>{nodes[4]}</div><span className="arrow" aria-hidden="true">→</span>
      <div className="diagram-node"><small>06 / PLATFORM</small>{nodes[5]}</div>
    </div>
    <p className="diagram-note">Illustrative technology map · not a client system blueprint.</p>
  </div>
}
export default function App() {
  const [menu,setMenu] = useState(false)
  const [progress,setProgress] = useState(0)
  const [active,setActive] = useState('#hero')
  const [project,setProject] = useState(0)
  const [skill,setSkill] = useState(0)
  const [skillQuery,setSkillQuery] = useState('')
  const visibleSkills = skillsData.flatMap((category,index)=>category.skills.map(item=>({...item,category:category.name,categoryIndex:index}))).filter(item=>(skill===-1||item.categoryIndex===skill)&&[item.name,item.description,item.category].join(' ').toLowerCase().includes(skillQuery.trim().toLowerCase()))
  const [palette,setPalette] = useState(false)
  const [query,setQuery] = useState('')
  const [copied,setCopied] = useState(false)
  const previousFocus = React.useRef<HTMLElement|null>(null)
  const paletteInput = React.useRef<HTMLInputElement|null>(null)
  const palettePanel = React.useRef<HTMLDivElement|null>(null)
  const choices = [['Home','#hero'],...links,['View résumé',resume],['GitHub',github],['LinkedIn',linkedin]]
  const shown = choices.filter(([label])=>label.toLowerCase().includes(query.toLowerCase()))
  const selected = projectsData[project]
  function openPalette() { previousFocus.current=document.activeElement as HTMLElement; setQuery('');setPalette(true) }
  function closePalette() {setPalette(false);previousFocus.current?.focus()}
  useEffect(()=>{
    const onScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max:0);let section='#hero';for(const [,id] of links){const el=document.querySelector(id);if(el && el.getBoundingClientRect().top<=160)section=id}setActive(section)}
    onScroll();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll)
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll)}
  },[])
  useEffect(()=>{
    const key=(event:KeyboardEvent)=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(palette)closePalette();else openPalette()}if(event.key==='Escape'){if(palette)closePalette();setMenu(false)}}
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)
  },[palette])
  useEffect(()=>{if(palette)paletteInput.current?.focus()},[palette])
  async function copyEmail(){try{await navigator.clipboard.writeText(email.slice(7));setCopied(true);window.setTimeout(()=>setCopied(false),2000)}catch{window.location.href=email}}
  return <div className="portfolio">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="reading-progress" style={{transform:'scaleX('+progress+')'}} aria-hidden="true"/>
    <header className="site-header"><nav className="nav-wrap" aria-label="Main navigation">
      <a href="#hero" className="brand" aria-label="Vineeth Reddy home"><span className="brand-mark">V<span>R</span></span><span className="brand-text">VINEETH<span>REDDY / ENGINEER</span></span></a>
      <div className={'nav-links '+(menu?'nav-open':'')}>{links.map(([name,href])=><a key={href} href={href} onClick={()=>setMenu(false)} aria-current={active===href?'location':undefined}>{name}</a>)}</div>
      <div className="nav-actions"><button className="command-button" onClick={openPalette} aria-label="Open quick navigation"><span>⌘</span> K</button><a className="nav-cta" href="#recruiter">Connect <span>↗</span></a><button className="menu-button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation">{menu?'✕':'☰'}</button></div>
    </nav></header>
    <main id="main" className="page-wrap">
      <section id="hero" className="hero">
        <div className="hero-copy">
          <div className="eyebrow hero-kicker"><i className="status-dot"/> SOFTWARE ENGINEER <span className="slash">·</span> INDIA</div>
          <h1>Vineeth Reddy<br/><em>Yadanaparthi<span className="accent">.</span></em></h1>
          <p className="hero-nameplate">Java Full Stack Developer <span>·</span> Consultant at KPMG</p>
          <p className="hero-lead">I build Java and Spring Boot services, enterprise APIs and full-stack applications. From asynchronous workflows to cloud delivery, I work where software meets real business needs.</p>
          <div className="hero-tech" aria-label="Core technologies">{['Java','Spring Boot','Microservices','React','Kafka','RabbitMQ'].map(t=><span key={t}>{t}</span>)}</div><div className="hero-actions"><a className="primary-action" href="#projects">Explore my work <span>↘</span></a><a className="secondary-action" href={resume} download="Vineeth_Reddy_Resume.pdf">Download résumé <span>↓</span></a></div>
          <div className="hero-social"><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a><a href={email}>Email ↗</a></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><div className="portrait-top"><span>THE ENGINEER</span><span>PROFILE / 01</span></div><div className="portrait-image"><img src="/vineeth-profile.png" alt="Vineeth Reddy Yadanaparthi" width="600" height="600" fetchPriority="high"/><div className="portrait-grid" aria-hidden="true"/><span className="portrait-cross" aria-hidden="true">+</span><span className="portrait-caption">Backend &amp;<br/>full-stack engineering.</span></div><div className="portrait-bottom"><div><small>BASED IN</small><strong>India</strong></div><div><small>CURRENT ROLE</small><strong>Consultant · KPMG</strong></div></div></div>
          <div className="floating-label"><i className="status-dot"/> JAVA / SPRING BOOT</div>
        </div>
      </section>
      <div className="metrics"><div><strong>05<span>+</span></strong><small>YEARS IN SOFTWARE</small></div><div><strong>03</strong><small>ORGANISATIONS</small></div><div><strong>02</strong><small>KEY INDUSTRIES*</small></div><div className="metric-stack"><span className="accent">SPECIALISATION</span><strong>Backend systems</strong><small>* Healthcare &amp; banking</small></div></div>
      <section id="about" className="section">
        <SectionTitle number="01" label="ENGINEER PROFILE" title="Engineering, with intention"/>
        <div className="about-grid"><div className="panel manifesto"><div className="card-index">01 / APPROACH</div><h3>Behind every interface is a system that has to work.</h3><p>My experience spans healthcare pricing, enterprise banking and full-stack development. I focus on service development, database-backed workflows, integration and the operational side of delivering software.</p><div className="tag-row">{['Java 17','Spring Boot','REST APIs','Microservices','React'].map(t=><span key={t}>{t}</span>)}</div></div><div className="panel capabilities"><div className="card-index">02 / CAPABILITIES</div>{[['01','Backend APIs','Java · Spring Boot · REST'],['02','Data & messaging','PostgreSQL · AlloyDB · Kafka · RabbitMQ · Pub/Sub'],['03','Cloud delivery','GKE · Docker · Kubernetes · CI/CD'],['04','Full-stack & identity','React · OIDC · SSO']].map(([n,t,d])=><div className="cap-row" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><span>↗</span></div>)}</div></div>
      </section>
      <section id="experience" className="section">
        <SectionTitle number="02" label="CAREER LOG" title="A career in building" description="From full-stack development to enterprise Java services and cloud-based application delivery."/>
        <div className="timeline">{experienceData.map((job,i)=><details className="job" key={job.company} open={i===0?true:undefined}><summary><div className="job-number">0{i+1}</div><div className="job-date">{job.year}</div><div className="job-title"><h3>{job.company}</h3><p>{job.role}</p></div><span className="job-expand" aria-hidden="true">+</span></summary><div className="job-content"><p>{job.description}</p><ul>{job.achievements?.map(a=><li key={a}>{a}</li>)}</ul></div></details>)}</div>
      </section>
      <section id="projects" className="section">
        <SectionTitle number="03" label="SELECTED WORK" title="Work behind the work" description="Representative professional work. Client-owned code and confidential implementation details are not published here."/>
        <div className="project-picker" aria-label="Select a case study">{projectsData.map((p,i)=><button key={p.id} className={project===i?'selected':''} aria-pressed={project===i} onClick={()=>setProject(i)}><span>0{i+1} / CASE STUDY</span><strong>{p.title}</strong><span className="picker-arrow">↗</span></button>)}</div>
        <article className="panel project-detail" aria-live="polite" key={selected.id}><div className="project-info"><div className="card-index">CASE STUDY / 0{project+1}</div><h3>{selected.title}</h3><p>{selected.longDescription}</p><h4>Engineering contributions</h4><ul>{selected.features.map(f=><li key={f}>{f}</li>)}</ul><div className="tag-row">{selected.stack.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-diagram"><Architecture index={project}/><div className="architecture-text"><div className="card-index">TECHNOLOGY CONTEXT</div><p>{selected.architecture}</p></div></div></article>
      </section>
      <section id="skills" className="section">
        <SectionTitle number="04" label="TOOLKIT" title="The engineering toolkit" description="Explore the technologies and practices behind my work."/>
        <div className="skills-toolbar"><div className="skills-count"><strong>{visibleSkills.length}</strong> technologies <span>·</span> {skillsData.length} categories</div><label className="skill-search"><span aria-hidden="true">⌕</span><input value={skillQuery} onChange={e=>{setSkillQuery(e.target.value);setSkill(-1)}} placeholder="Find a technology..." aria-label="Search technologies"/>{skillQuery&&<button onClick={()=>setSkillQuery('')} aria-label="Clear search">×</button>}</label></div><div className="skills-layout"><div className="skill-nav" aria-label="Skill categories"><button aria-pressed={skill===-1} className={skill===-1?'selected':''} onClick={()=>setSkill(-1)}><span>00</span>All technologies<span>→</span></button>{skillsData.map((s,i)=><button key={s.name} aria-pressed={skill===i} className={skill===i?'selected':''} onClick={()=>setSkill(i)}><span>0{i+1}</span>{s.name}<span>→</span></button>)}</div><div className="skill-grid" aria-live="polite">{visibleSkills.map(s=><article className="panel skill-card" key={s.name}><div className="card-index">{s.category}</div><h3>{s.name}</h3><p>{s.description}</p>{s.level && <span className="skill-label">{s.level}</span>}</article>)}{visibleSkills.length===0&&<div className="panel empty-skills">No matching technologies. <button onClick={()=>{setSkill(-1);setSkillQuery('')}}>Clear filters</button></div>}</div></div>
      </section>
      <section id="resume" className="section resume-band"><div><div className="eyebrow"><span>05</span> / RÉSUMÉ</div><h2>All the details.<br/><em>One document.</em></h2><p>Experience, technical skills and professional background in a downloadable PDF.</p></div><div className="resume-actions"><a className="primary-action" href={resume} download="Vineeth_Reddy_Resume.pdf">Download PDF <span>↓</span></a><a className="secondary-action" href={resume} target="_blank" rel="noreferrer">Open résumé <span>↗</span></a></div></section>
      <section id="recruiter" className="section contact-section"><div className="eyebrow"><span>06</span> / CONTACT</div><h2>Let's build<br/><em>something <span className="accent">real.</span></em></h2><p>Connect with me about software engineering, Java development or enterprise application delivery.</p><div className="contact-links"><a href={email} className="primary-action">Send an email <span>↗</span></a><button className="secondary-action" onClick={copyEmail}>{copied?'Email copied ✓':'Copy email'} <span>▢</span></button><a className="secondary-action" href={linkedin}>LinkedIn <span>↗</span></a><a className="secondary-action" href={github}>GitHub <span>↗</span></a></div><span className="sr-only" role="status">{copied?'Email copied to clipboard':''}</span></section>
    </main>
    <footer className="site-footer"><div className="page-wrap footer-wrap"><span>© {new Date().getFullYear()} VINEETH REDDY YADANAPARTHI</span><span>DESIGNED FOR THE WEB / BUILT WITH REACT</span><a href="#hero">BACK TO TOP ↑</a></div></footer>
    {palette&&<div className="palette-backdrop" onClick={closePalette}><div className="palette-panel" role="dialog" aria-modal="true" aria-label="Quick navigation" ref={palettePanel} onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==='Tab'){const items=Array.from(palettePanel.current?.querySelectorAll<HTMLElement>('input,button,a[href]')??[]);if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus()}}}}><div className="palette-search"><input ref={paletteInput} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Jump to a section..." aria-label="Search navigation"/><button onClick={closePalette}>Esc</button></div>{shown.map(([name,url])=><a key={url} href={url} onClick={closePalette}>{name}<span>↗</span></a>)}{!shown.length&&<p>No matching sections.</p>}</div></div>}
  </div>
}
