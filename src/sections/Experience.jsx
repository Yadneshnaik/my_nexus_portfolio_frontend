import { motion } from 'framer-motion'
import { History, GraduationCap, BriefcaseBusiness } from 'lucide-react'
import { timeline } from '../data/portfolio'

export default function Experience() {
  return <motion.section className="module-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <div className="section-heading"><div><span className="eyebrow">SYS-05 / CAREER DATABASE</span><h2>MISSION <em>LOGS</em></h2><p>A timeline of learning, creative work and professional development.</p></div><History className="heading-icon"/></div>
    <div className="timeline-wrap">{timeline.map((item, i) => <div className="timeline-item" key={item.title}><div className="timeline-marker">{i === 0 ? <BriefcaseBusiness size={16}/> : <GraduationCap size={16}/>}</div><div className="glass-panel timeline-card"><span className="eyebrow">{item.date}</span><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div></div>)}</div>
  </motion.section>
}
