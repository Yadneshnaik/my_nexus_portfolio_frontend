import { X, ExternalLink, Github } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null
  return <div className="modal-backdrop-custom" onMouseDown={onClose}>
    <div className="project-modal" onMouseDown={e => e.stopPropagation()}>
      <div className="modal-top"><span className="eyebrow">MISSION FILE // {project.id}</span><button onClick={onClose}><X size={18}/></button></div>
      <span className="project-status">{project.status}</span>
      <h2>{project.title}</h2><p>{project.description}</p>
      <div className="detail-block"><label>CHALLENGE</label><p>{project.challenge}</p></div>
      <div className="detail-block"><label>APPROACH / SOLUTION</label><p>{project.solution}</p></div>
      <label>TECHNOLOGY STACK</label><div className="tag-list mb-4">{project.stack.map(x => <span key={x}>{x}</span>)}</div>
    </div>
  </div>
}
