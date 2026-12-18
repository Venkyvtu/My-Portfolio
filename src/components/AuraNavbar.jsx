import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const LINKS = [
  ['About',     '#about'],
  ['Projects',  '#projects'],
  ['Tech Stack','#skills'],
  ['Contact',   '#contact'],
]

export default function AuraNavbar() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        const hit = LINKS.filter(([, href]) => {
          const el = document.querySelector(href)
          return el && el.getBoundingClientRect().top <= 140
        }).at(-1)
        setActive(hit?.[1] ?? '#home')
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update) }
  }, [])

  return (
    <motion.div
      className={`an-wrap${scrolled ? ' an-scrolled' : ''}`}
      initial={reduced ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Site navigation"
    >
      <nav className="an-pill" role="navigation">
        {/* monogram */}
        <a className="an-logo" href="#home" aria-label="Banka Venkateswarlu home">
          <span className="an-mark">VB</span>
        </a>

        {/* links */}
        <ul className="an-links" role="list">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                className={`an-link${active === href ? ' an-link-active' : ''}`}
                href={href}
                aria-current={active === href ? 'location' : undefined}
              >
                {label}
                <span className="an-link-bar" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a className="an-cta" href="#contact">
          Let's Talk <ArrowUpRight size={13} />
        </a>
      </nav>
    </motion.div>
  )
}
