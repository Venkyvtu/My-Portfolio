import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const dust = [
  [8, 22, 0.4], [16, 74, 0.7], [23, 42, 0.55], [31, 84, 0.8], [38, 17, 0.62], [46, 68, 0.38],
  [54, 31, 0.74], [62, 79, 0.48], [69, 15, 0.84], [76, 55, 0.56], [84, 28, 0.68], [91, 72, 0.42],
]

function LetterReveal({ text, delay = 0 }) {
  return <span className="intro-name-line" aria-label={text}>
    {[...text].map((letter, index) => <motion.span aria-hidden="true" key={`${letter}-${index}`} initial={{ opacity: 0, y: 18, filter: 'blur(7px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, delay: delay + index * 0.028, ease: [0.22, 1, 0.36, 1] }}>{letter}</motion.span>)}
  </span>
}

export default function Intro() {
  const [visible, setVisible] = useState(false)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try { seen = sessionStorage.getItem('vb-intro-seen') === '1' } catch {}
    if (seen || reduced) { setDone(true); return }
    if (!done) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        try { sessionStorage.setItem('vb-intro-seen', '1') } catch {}
      }, 4200)
      return () => clearTimeout(timer)
    }
  }, [done])
  const skip = () => {
    setVisible(false)
    try { sessionStorage.setItem('vb-intro-seen', '1') } catch {}
    window.dispatchEvent(new Event('vb-portfolio:intro-skip'))
  }
  return <AnimatePresence>
    {visible && <motion.div className="intro" aria-label="Portfolio introduction" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -12, transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}>
      <div className="intro-atmosphere" aria-hidden="true">
        <div className="intro-haze intro-haze-left"/><div className="intro-haze intro-haze-right"/>
        <div className="intro-beam intro-beam-one"/><div className="intro-beam intro-beam-two"/>
        {dust.map(([x, y, duration], index) => <span key={index} className="intro-dust" style={{ left: `${x}%`, top: `${y}%`, '--dust-duration': `${duration + 3}s`, '--dust-delay': `${-index * 0.41}s` }}/>) }
      </div>
      <div className="intro-composition">
        <motion.div className="intro-sculpture" initial={{ opacity: 0, scale: 0.72, rotateX: 46, rotateY: -24 }} animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }} aria-hidden="true">
          <svg viewBox="0 0 120 78" role="presentation">
            <defs><linearGradient id="intro-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f5f8"/><stop offset=".27" stopColor="#8894a8"/><stop offset=".52" stopColor="#e4e9ef"/><stop offset=".76" stopColor="#7184a6"/><stop offset="1" stopColor="#d7e2ed"/></linearGradient></defs>
            <path className="intro-sculpture-halo" d="M60 39C47 21 28 16 17 28 3 43 20 62 34 55c11-5 19-17 26-16 9 0 16 14 27 18 14 5 30-12 17-26-12-13-32-8-44 8Z"/>
            <path className="intro-sculpture-path" d="M60 39C47 21 28 16 17 28 3 43 20 62 34 55c11-5 19-17 26-16 9 0 16 14 27 18 14 5 30-12 17-26-12-13-32-8-44 8Z"/>
          </svg>
          <span>VB</span>
        </motion.div>
        <motion.div className="intro-identity" initial={{ opacity: 0, y: 17 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <span className="intro-kicker">A PERSONAL PRACTICE IN TECHNOLOGY & FORM</span>
          <h1><LetterReveal text="BANKA" delay={1.08}/><LetterReveal text="VENKATESWARLU" delay={1.24}/></h1>
          <motion.p className="intro-role" initial={{ opacity: 0, letterSpacing: '.24em' }} animate={{ opacity: 1, letterSpacing: '.17em' }} transition={{ delay: 2.05, duration: 0.9 }}>CREATIVE DEVELOPER <i>·</i> AI &amp; MACHINE LEARNING</motion.p>
        </motion.div>
      </div>
      <div className="intro-footer"><span>INDEPENDENTLY CURIOUS</span><span className="intro-progress"><i/></span><span>PORTFOLIO&nbsp; / &nbsp;2026</span></div>
      <button className="intro-skip" onClick={skip}>Skip intro <ArrowUpRight size={14} /></button>
    </motion.div>}
  </AnimatePresence>
}
