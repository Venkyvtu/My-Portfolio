import { useState } from 'react'
import { Github, Linkedin, Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const links = [['About', '#about'], ['Education', '#education'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Recognition', '#certifications'], ['Contact', '#contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="brand" href="#home" aria-label="Banka Venkateswarlu home"><span className="brand-mark">VB</span><span>Banka<span className="brand-muted">/</span>V</span></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <div className="nav-actions"><a className="nav-social" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a className="nav-social" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </header>
}
