import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const lines = [
  'NEXUS CORE INITIALIZING...',
  'LOADING VISUAL INTERFACE........ OK',
  'CONNECTING DEVELOPER MODULE..... OK',
  'MOUNTING PROJECT ARCHIVE........ OK',
  'ESTABLISHING SECURE CHANNEL..... OK',
  'WELCOME, VISITOR.'
]

export default function BootScreen({ onComplete }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setCount(v => {
      if (v >= lines.length) { clearInterval(timer); setTimeout(onComplete, 450); return v }
      return v + 1
    }), 360)
    return () => clearInterval(timer)
  }, [onComplete])

  return <motion.div className="boot-screen" exit={{ opacity: 0 }} transition={{ duration: .55 }}>
    <div className="boot-grid" />
    <div className="boot-content">
      <div className="boot-mark"><span>YN</span></div>
      <div className="eyebrow mb-3">NEXUS OPERATING ENVIRONMENT <span className="pulse-dot" /></div>
      <h1 className="boot-title">SYSTEM <em>BOOT</em></h1>
      <div className="boot-lines">
        {lines.slice(0, count).map((line, i) => <motion.div key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={i === lines.length - 1 ? 'boot-success' : ''}>{'>'} {line}</motion.div>)}
      </div>
      <div className="boot-progress"><span style={{ width: `${count / lines.length * 100}%` }} /></div>
      <div className="d-flex justify-content-between boot-foot"><span>INITIALIZING EXPERIENCE</span><button onClick={onComplete}>SKIP INTRO ↗</button></div>
    </div>
  </motion.div>
}
