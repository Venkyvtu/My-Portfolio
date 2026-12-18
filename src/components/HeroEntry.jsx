import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowDown, ChevronDown, ExternalLink } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const HeroScene = lazy(() => import('../scenes/HeroScene.jsx'))

/* ─── animation variants ─────────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1]

const auraV = {
  hidden: { scale: 0.6, opacity: 0 },
  show:   { scale: 1,   opacity: 1, transition: { duration: 1.1, ease } },
}
const badgeV = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.7, delay: 0.5, ease } },
}
const lineV = (delay) => ({
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.75, delay, ease } },
})
const ctaV = {
  hidden: { opacity: 0, scale: 0.94 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.55, delay: 0.95, ease } },
}
const stripV = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, delay: 1.25, ease } },
}
const chevronV = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.5, delay: 1.4 } },
}

const PREVIEW = [
  { label: 'Delta — Agentic AI', sub: 'Revenue Assurance Pipeline' },
  { label: 'PPE Detection', sub: 'YOLOv8 · 0.864 mAP@0.5' },
  { label: 'TCS Internship', sub: 'Generative & Agentic AI' },
]

/* ─── component ──────────────────────────────────────────────────────────── */
export default function HeroEntry() {
  const reduced = useReducedMotion()
  const auraRef = useRef(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const raf = useRef(null)
  const current = useRef({ x: 0, y: 0 })

  /* smooth spring cursor tracking — desktop only */
  useEffect(() => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY })
    window.addEventListener('pointermove', onMove, { passive: true })

    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      if (!auraRef.current) { raf.current = requestAnimationFrame(tick); return }
      const rect = auraRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width  / 2
      const cy = rect.top  + rect.height / 2
      const tx = (mouse.x - cx) * 0.12
      const ty = (mouse.y - cy) * 0.12
      current.current.x = lerp(current.current.x, tx, 0.06)
      current.current.y = lerp(current.current.y, ty, 0.06)
      auraRef.current.style.transform =
        `translate(calc(-50% + ${current.current.x}px), calc(-50% + ${current.current.y}px))`
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [mouse, reduced])

  const animate = reduced ? false : 'show'

  return (
    <section className="he-root hero" id="home" aria-label="Hero">
      {/* ── film grain overlay ── */}
      <div className="he-grain" aria-hidden="true" />

      {/* ── ambient aura ── */}
      <div className="he-aura-wrap" aria-hidden="true">
        <motion.div
          className="he-aura"
          ref={auraRef}
          variants={auraV}
          initial="hidden"
          animate={animate}
        >
          <div className="he-aura-layer he-aura-indigo" />
          <div className="he-aura-layer he-aura-cyan"   />
          <div className="he-aura-layer he-aura-violet" />
          {/* perspective grid — radial-masked inside aura */}
          <div className="he-grid" aria-hidden="true" />
        </motion.div>
      </div>

      {/* ── 3-D scene — lazy, behind content, aria-hidden ── */}
      {!reduced && (
        <div className="he-scene hero-art-wrap" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
      )}

      {/* ── content ── */}
      <div className="he-content">
        {/* status badge */}
        <motion.div
          className="he-badge"
          variants={badgeV}
          initial="hidden"
          animate={animate}
        >
          <span className="he-badge-dot" aria-hidden="true" />
          Open to Software Engineering &amp; Full-Stack Roles
        </motion.div>

        {/* headline */}
        <motion.h1
          className="he-headline"
          variants={lineV(0.6)}
          initial="hidden"
          animate={animate}
        >
          <span className="he-name">Banka Venkateswarlu</span>
          <span className="he-statement">Building Scalable<br />Digital Experiences.</span>
        </motion.h1>

        {/* subheadline */}
        <motion.p
          className="he-sub"
          variants={lineV(0.75)}
          initial="hidden"
          animate={animate}
        >
          Computer Science Engineer &amp; Full-Stack Developer specializing in
          real-time web applications, React, Node.js, and Agentic AI architectures.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="he-ctas"
          variants={ctaV}
          initial="hidden"
          animate={animate}
        >
          <a className="he-btn he-btn-primary" href="#projects">
            Explore My Work
            <ArrowRight size={15} />
          </a>
          <a
            className="he-btn he-btn-ghost"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download
          >
            Download Résumé
            <ArrowDown size={14} className="he-arrow-icon" />
          </a>
        </motion.div>

        {/* preview strip */}
        <motion.div
          className="he-strip"
          variants={stripV}
          initial="hidden"
          animate={animate}
          aria-label="Featured work"
        >
          {PREVIEW.map((item) => (
            <a key={item.label} className="he-strip-card" href="#projects">
              <span className="he-strip-label">{item.label}</span>
              <span className="he-strip-sub">{item.sub}</span>
              <ExternalLink size={10} className="he-strip-icon" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* scroll chevron */}
      <motion.a
        className="he-scroll"
        href="#about"
        aria-label="Scroll to about"
        variants={chevronV}
        initial="hidden"
        animate={animate}
      >
        <ChevronDown size={20} className="he-chevron" />
      </motion.a>
    </section>
  )
}
