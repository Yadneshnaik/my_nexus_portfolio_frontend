import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Layers3, Search } from 'lucide-react'
import { projects } from '../data/portfolio'
import ProjectModal from '../components/ProjectModal'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const filters = ['All', ...new Set(projects.map(p => p.category))]
  const visible = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter])
  return <motion.section className="module-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <div className="section-heading"><div><span className="eyebrow">SYS-04 / PROJECT ARCHIVE</span><h2>MISSION <em>CONTROL</em></h2><p>Selected builds, experiments and concepts from the development lab.</p></div><Layers3 className="heading-icon"/></div>
    <div className="project-toolbar"><div className="filter-list">{filters.map(f => <button key={f} className={filter === f ? 'selected' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div><span><Search size={14}/> {visible.length} MISSIONS FOUND</span></div>
    <div className="row g-3">{visible.map((p, i) => <div className="col-md-6" key={p.id}><motion.button layout onClick={() => setSelected(p)} className="project-card text-start w-100" whileHover={{ y: -5 }}><div className="project-card-top"><span>MISSION // {p.id}</span><span>{p.status}</span></div><div className="project-art"><div className="art-orbit"/><div className="art-core">{p.id}</div><span className="art-cross">+</span></div><div className="project-card-body"><div className="project-category">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-open">OPEN MISSION FILE <ArrowUpRight size={16}/></div></div></motion.button></div>)}</div>
    <ProjectModal project={selected} onClose={() => setSelected(null)}/>
  </motion.section>
}
