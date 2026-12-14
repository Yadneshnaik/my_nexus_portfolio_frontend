import { motion } from 'framer-motion'
import { Cpu, Braces, Database, Palette, Wrench } from 'lucide-react'
import { skills } from '../data/portfolio'

const icons = [Braces, Cpu, Database, Palette, Wrench]
export default function Skills() {
  return <motion.section className="module-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <div className="section-heading"><div><span className="eyebrow">SYS-03 / TECHNOLOGY DATABASE</span><h2>TECH <em>ARSENAL</em></h2><p>Tools, languages and platforms I use to turn ideas into working experiences.</p></div><Cpu className="heading-icon"/></div>
    <div className="row g-3">{skills.map((group, i) => { const Icon = icons[i]; return <div className="col-md-6 col-xl-4" key={group.group}><div className="glass-panel skill-panel"><div className="skill-head"><div className="skill-icon"><Icon size={20}/></div><span>MODULE 0{i+1}</span></div><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}<i/></span>)}</div><div className="module-foot"><span>MODULE STATUS</span><b><i className="pulse-dot"/> ACTIVE</b></div></div></div>})}</div>
    <div className="arsenal-note"><span className="pulse-dot"/> SKILLS ARE PRESENTED AS TECHNOLOGY AREAS, NOT SELF-ASSIGNED PROFICIENCY SCORES.</div>
  </motion.section>
}
