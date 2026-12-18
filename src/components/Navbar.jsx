import { useEffect, useState } from 'react'
import { Github, Linkedin, Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const links = [['About', '#about'], ['Education', '#education'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Recognition', '#certifications'], ['Contact', '#contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 18)
        const current = links.filter(([, href]) => {
          const section = document.querySelector(href)
          return section && section.getBoundingClientRect().top <= 150
        }).at(-1)
        setActive(current?.[1] ?? '#home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update) }
  }, [])
  return <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
    <a className="brand" href="#home" aria-label="Banka Venkateswarlu home"><span className="brand-mark">VB</span><span>Banka<span className="brand-muted">/</span>V</span></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
      {links.map(([label, href]) => <a className={active === href ? 'is-active' : ''} key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <div className="nav-actions"><a className="nav-social" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a className="nav-social" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </header>
}
