import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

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
      }, 1800)
      return () => clearTimeout(timer)
    }
  }, [done])
  const skip = () => {
    setVisible(false)
    try { sessionStorage.setItem('vb-intro-seen', '1') } catch {}
  }
  return <AnimatePresence>
    {visible && <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -20, transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}>
      <div className="intro-orb" aria-hidden="true"><span>VB</span></div>
      <motion.p className="intro-label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>BANKA VENKATESWARLU</motion.p>
      <span className="intro-caption">DIGITAL CRAFT · 2026</span>
      <button className="intro-skip" onClick={skip}>Skip intro <ArrowUpRight size={14} /></button>
    </motion.div>}
  </AnimatePresence>
}
