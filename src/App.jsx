import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Code2, ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin, Phone, Sparkles, X } from 'lucide-react'
import Intro from './components/Intro.jsx'
import Navbar from './components/Navbar.jsx'
import { certifications, education, experience, profile, projects, skillGroups } from './data/portfolio.js'

const HeroScene = lazy(() => import('./scenes/HeroScene.jsx'))

function WebGLFallback() {
  return <div className="fallback-art" aria-label="Abstract luminous infinity illustration"><div className="fallback-knot" /><div className="fallback-orbit" /><span>VB · 01</span></div>
}

class SceneBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <WebGLFallback /> : this.props.children }
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduced ? 0 : 0.72, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-gridlines" aria-hidden="true" />
    <div className="hero-copy">
      <div className="eyebrow"><span className="pulse-dot" /> Available for software & AI/ML opportunities</div>
      <p className="hero-overline">CREATIVE DEVELOPMENT <span>·</span> ARTIFICIAL INTELLIGENCE</p>
      <h1 className="hero-name"><span>BANKA</span><span>VENKATESWARLU</span></h1>
      <p className="hero-tagline">Building intelligent digital experiences <em>through code.</em></p>
      <p className="hero-summary">Software developer and AI/ML enthusiast exploring thoughtful engineering, machine learning, and agentic systems.</p>
      <div className="hero-buttons"><a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a><a className="button button-secondary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>Download résumé <ArrowDown size={15} /></a></div>
      <div className="hero-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a></div>
    </div>
    <div className="hero-art-wrap"><div className="art-glow" /><Suspense fallback={<WebGLFallback />}><SceneBoundary><HeroScene /></SceneBoundary></Suspense><div className="art-label"><span>FIELD NOTES / 01</span><span>CURIOUS BY DESIGN</span></div><div className="art-index">VB<span> / 26</span></div></div>
    <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><div /></a>
    <div className="hero-coordinate">13°04′N&nbsp;&nbsp; 80°10′E</div>
  </section>
}

function SectionHeading({ index, eyebrow, title, note }) {
  return <div className="section-heading"><span className="section-index">{index} / 06</span><div><p className="section-kicker">{eyebrow}</p><h2>{title}</h2>{note && <p className="section-note">{note}</p>}</div></div>
}

function About() {
  return <section className="content-section section-wrap" id="about"><SectionHeading index="01" eyebrow="A little about me" title={<>Curiosity is the<br /><em>starting point.</em></>} />
    <div className="about-layout"><Reveal className="portrait-card"><img src={`${import.meta.env.BASE_URL}photo1.jpg`} alt="Portrait of Banka Venkateswarlu" loading="lazy" /><div className="portrait-shade"/><div className="portrait-caption"><span>BASED IN INDIA</span><MapPin size={14}/></div><span className="portrait-stamp">VB</span></Reveal>
      <Reveal className="about-copy" delay={0.12}><p className="lead-copy">From a foundation in Python and Java to a fascination with systems that can reason, retrieve, and act — I like building where software meets possibility.</p><p>I started out as a software developer with a solid grounding in Python and Java, building backend logic and working through Computer Science fundamentals at Vel Tech University. Along the way I got pulled into machine learning — first as a way to solve specific problems like image classification, then as a broader interest of its own.</p><p>That interest has since moved toward Generative AI and Agentic AI: designing systems where multiple LLM-driven agents coordinate to complete a task end-to-end. I enjoy working across the stack this requires — orchestration logic, cloud infrastructure, data handling and the backend engineering that holds it all together.</p><p>I work well in collaborative environments, enjoy learning technologies as a project demands them, and I’m most motivated by problems where the solution isn’t obvious at the start.</p><div className="focus-line"><Sparkles size={15}/><div><span>EXPLORING NOW</span><p>Generative AI · Agentic AI · LLM Applications · RAG · LangGraph · AWS · Azure OpenAI · AI Observability & Guardrails</p></div></div><a className="text-link" href={`${import.meta.env.BASE_URL}resume.pdf`} download>View résumé <ArrowUpRight size={16}/></a></Reveal></div>
  </section>
}

function Background() {
  return <section className="content-section section-wrap" id="experience"><SectionHeading index="02" eyebrow="The path so far" title="Learning by doing." note="A foundation in engineering, strengthened through hands-on work and continuous curiosity." />
    <div className="background-grid"><div className="subsection" id="education"><div className="subsection-title"><GraduationCap size={18}/><h3>Education</h3></div><div className="timeline">{education.map((item, i) => <Reveal className="timeline-item" key={item.school} delay={i * 0.08}><span className="timeline-dot"/><span className="timeline-date">{item.period}</span><h4>{item.school}</h4><p>{item.degree}</p><span className="timeline-result">{item.result}</span></Reveal>)}</div></div>
      <div className="subsection experience-subsection"><div className="subsection-title"><BriefcaseBusiness size={18}/><h3>Experience</h3></div><Reveal className="experience-card"><span className="experience-date">PROFESSIONAL / TRAINING</span><h4>{experience.company}</h4><p>{experience.description}</p><div className="tag-list">{experience.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal></div></div>
  </section>
}

function Skills() {
  return <section className="content-section section-wrap" id="skills"><SectionHeading index="03" eyebrow="Tools & technologies" title="A flexible toolkit." note="Technologies I have worked with across projects, coursework, and professional training." /><div className="skill-groups">{skillGroups.map((group, i) => <Reveal className="skill-group" key={group.title} delay={i * 0.05}><div className="skill-group-head"><Code2 size={16}/><h3>{group.title}</h3><span>{String(i + 1).padStart(2, '0')}</span></div><div className="skill-pills">{group.items.map(item => <span key={item}><i aria-hidden="true">{item === 'JavaScript' ? 'JS' : item.slice(0, 2).toUpperCase()}</i>{item}</span>)}</div></Reveal>)}</div></section>
}

function ProjectArtwork({ type }) {
  if (type === 'pipeline') return <div className="artwork artwork-pipeline" aria-hidden="true"><div><i/><span>REMITTANCE</span></div><b/><div><i/><span>CASH APP.</span></div><b/><div><i/><span>DISPUTES</span></div><b/><div><i/><span>RESOLUTION</span></div></div>
  if (type === 'waveform') return <div className="artwork artwork-waveform" aria-hidden="true">{[18, 32, 48, 25, 68, 88, 46, 28, 64, 100, 72, 38, 22, 52, 80, 44, 30, 61, 36, 18].map((height, i) => <i key={i} style={{ '--wave': `${height}%`, '--wave-delay': `${i * -0.09}s` }}/>)}</div>
  if (type === 'ledger') return <div className="artwork artwork-ledger" aria-hidden="true"><span className="ledger-heading"/><div><i/><i/><i/></div><div><i/><i/><i/></div><div><i/><i/><i/></div><div><i/><i/><i/></div></div>
  if (type === 'timeline') return <div className="artwork artwork-timeline" aria-hidden="true"><div className="timeline-track"><i/><i/><i/><i/></div><div className="timeline-bars"><span/><span/><span/><span/></div></div>
  if (type === 'radiograph') return <div className="artwork artwork-radiograph" aria-hidden="true"><div className="scan-frame"><i/><i/><i/><b/></div><span className="scan-sweep"/></div>
  if (type === 'finance') return <div className="artwork artwork-finance" aria-hidden="true"><div className="finance-ring"><i/></div><div className="finance-ledger"><span/><span/><span/><span/></div></div>
  return <div className="artwork artwork-vision" aria-hidden="true"><span className="vision-frame vision-frame-a"/><span className="vision-frame vision-frame-b"/><span className="vision-crosshair"/><i className="vision-corner"/></div>
}

function AgenticFlow() {
  const steps = [
    ['01', 'User query', 'The request or task, expressed in natural language.'],
    ['02', 'LLM / Agent', 'Reasons over the query and decides whether to answer or call a tool.'],
    ['03', 'Tools', 'Functions, APIs, or agent nodes such as LangGraph steps.'],
    ['04', 'Knowledge / data', 'Retrieved context from documents, databases, or a vector store.'],
    ['05', 'Response', 'A result shaped by the request and supporting context.'],
  ]
  return <section className="flow-section section-wrap"><div className="flow-heading"><span className="section-kicker">SYSTEMS THINKING / AGENTIC AI</span><h2>How an agent can turn a question<br/>into <em>an informed response.</em></h2><p>A conceptual request path through an LLM-based agent — concepts I’ve studied and applied at prototype scale.</p></div><div className="flow-steps">{steps.map(([index, name, description]) => <Reveal className="flow-step" key={index}><span>{index}</span><h3>{name}</h3><p>{description}</p></Reveal>)}</div></section>
}

function ProjectCard({ project, index, onOpen }) {
  return <Reveal className={`project-card accent-${project.accent}`} delay={(index % 2) * 0.08}><button className="project-hit" onClick={() => onOpen(project)} aria-label={`Read about ${project.title}`}><div className="project-visual"><div className="visual-grid"/><ProjectArtwork type={project.visual}/><span className="project-count">{String(index + 1).padStart(2, '0')}</span><span className="visual-label">SCHEMATIC / NOT A SCREENSHOT</span><ArrowUpRight size={19} className="project-open"/></div><div className="project-content"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.technologies.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div></div></button><div className="project-footer">{project.github ? <a href={project.github} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}><Github size={15}/> View repository <ExternalLink size={12}/></a> : <span className="private-note">{project.title.startsWith('Delta') ? 'Prototype · details available' : 'Repository link not listed'}</span>}</div></Reveal>
}

function Projects() {
  const [active, setActive] = useState(null)
  const [filter, setFilter] = useState('All')
  const opener = useRef(null)
  const showProject = project => { opener.current = document.activeElement; setActive(project) }
  useEffect(() => {
    if (!active) return
    const close = event => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'Tab') {
        const controls = document.querySelectorAll('.project-modal button, .project-modal a[href]')
        const first = controls[0], last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', close)
    requestAnimationFrame(() => document.querySelector('.modal-close')?.focus())
    return () => { window.removeEventListener('keydown', close); document.body.classList.remove('modal-open'); opener.current?.focus() }
  }, [active])
  const filters = ['All', 'AI / ML', 'Web', 'Java', 'Python', 'Agentic AI']
  const filtered = projects.filter(project => filter === 'All' || (filter === 'AI / ML' && /Computer Vision|AI \/ NLP|Agentic AI/.test(project.type)) || (filter === 'Web' && /Web Application/.test(project.type)) || (filter === 'Agentic AI' && /Agentic AI/.test(project.type)) || project.technologies.some(technology => technology.toLowerCase() === filter.toLowerCase()))
  return <section className="content-section section-wrap projects-section" id="projects"><SectionHeading index="04" eyebrow="Selected projects" title={<>Made with intent.<br /><em>Built to learn.</em></>} note="A selection of AI, computer vision, and application projects."/><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(option => <button key={option} className={filter === option ? 'is-active' : ''} onClick={() => setFilter(option)} aria-pressed={filter === option}>{option}</button>)}</div><div className="projects-grid">{filtered.map(project => <ProjectCard key={project.title} project={project} index={projects.indexOf(project)} onOpen={showProject}/>)}</div>
    <AnimatePresence>{active && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && setActive(null)}><motion.article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 16, opacity: 0 }}><button className="modal-close" onClick={() => setActive(null)} aria-label="Close project details"><X size={19}/></button><p className="project-type">{active.type}</p><h2 id="modal-title">{active.title}</h2><p>{active.detail}</p><div className="tag-list">{active.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>{active.github && <a className="button button-primary" href={active.github} target="_blank" rel="noreferrer">Open GitHub repository <ExternalLink size={15}/></a>}</motion.article></motion.div>}</AnimatePresence>
  </section>
}

function Recognition() {
  return <section className="content-section section-wrap" id="certifications"><SectionHeading index="05" eyebrow="Recognition & learning" title="Always in progress."/><div className="recognition-grid"><div className="cert-grid">{certifications.map((cert, i) => <Reveal className="cert-card" key={cert.title} delay={i * 0.08}><span className="cert-index">0{i + 1}</span><BadgeCheck size={19}/><span className="cert-issuer">{cert.issuer}</span><h3>{cert.title}</h3><p>{cert.label}</p></Reveal>)}</div><Reveal className="achievement-card" id="achievements"><span className="achievement-icon"><Sparkles size={18}/></span><span className="section-kicker">Achievement</span><h3>Machine-learning object detection competition</h3><p>College competition entry focused on machine-learning object detection.</p><span className="achievement-rule"/></Reveal></div></section>
}

function Contact() {
  const items = [[Mail, 'Email', profile.email, `mailto:${profile.email}`], [Phone, 'Phone', profile.phone, 'tel:+919346752894'], [Github, 'GitHub', '/Venkyvtu', profile.github], [Linkedin, 'LinkedIn', '/venkateswarlu-banka', profile.linkedin]]
  return <section className="contact-section section-wrap" id="contact"><div className="contact-orb"/><SectionHeading index="06" eyebrow="Your turn" title={<>Let’s make something<br /><em>meaningful.</em></>} note="Open to software development and AI/ML roles, collaborations, or a good technical conversation."/><div className="contact-layout"><div className="contact-list">{items.map(([Icon, label, value, href]) => <a href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}><span className="contact-icon"><Icon size={17}/></span><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={16}/></a>)}</div><div className="contact-note"><span className="section-kicker">A GOOD CONVERSATION STARTS SOMEWHERE</span><p>Have a thoughtful problem to solve? I’d love to hear what you’re working on.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowRight size={15}/></a></div></div></section>
}

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lenis
    let raf
    let ctx
    let cancelled = false
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else if (lenis) raf = requestAnimationFrame(tick)
    }
    const tick = time => { if (cancelled || document.hidden) return; lenis?.raf(time); raf = requestAnimationFrame(tick) }
    import('gsap').then(({ default: gsap }) => import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.fromTo('.hero-copy > *', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', delay: 0.15 })
        gsap.utils.toArray('.section-heading').forEach(heading => {
          gsap.fromTo(heading, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: heading, start: 'top 84%', once: true } })
        })
      })
    }))
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled || matchMedia('(pointer: coarse)').matches) return
      lenis = new Lenis({ duration: 1.05, smoothWheel: true })
      raf = requestAnimationFrame(tick)
    })
    document.addEventListener('visibilitychange', onVisibility)
    return () => { cancelled = true; document.removeEventListener('visibilitychange', onVisibility); cancelAnimationFrame(raf); lenis?.destroy(); ctx?.revert() }
  }, [])
  return <><a className="skip-link" href="#main">Skip to content</a><Intro/><Navbar/><main id="main"><Hero/><About/><Background/><Skills/><AgenticFlow/><Projects/><Recognition/><Contact/></main><footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">VB</span><span>Banka<span className="brand-muted">/</span>V</span></a><p>Thoughtfully built, with curiosity at the center.</p><span>© {new Date().getFullYear()} Banka Venkateswarlu</span></footer></>
}

