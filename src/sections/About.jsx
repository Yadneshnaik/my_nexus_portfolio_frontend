import { motion } from 'framer-motion'
import { Fingerprint, MapPin, GraduationCap, Code2, Palette } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function About() {
  return <motion.section className="module-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <div className="section-heading"><div><span className="eyebrow">SYS-02 / IDENTITY DATABASE</span><h2>IDENTITY <em>PROFILE</em></h2><p>Behind the interface: the person, curiosity and craft.</p></div><Fingerprint className="heading-icon"/></div>
    <div className="row g-4">
      <div className="col-lg-7"><div className="glass-panel profile-panel"><div className="profile-avatar"><span>YN</span><i/></div><div className="eyebrow mt-4">PROFILE SUBJECT / 001</div><h3>{profile.name}</h3><div className="role-text">{profile.role} <span>·</span> {profile.subtitle}</div><p className="body-copy mt-4">{profile.summary}</p><div className="profile-facts"><span><MapPin size={15}/> {profile.location}</span><span><GraduationCap size={15}/> MSc IT Student</span></div></div></div>
      <div className="col-lg-5"><div className="identity-stack">
        <div className="glass-panel mini-panel"><Code2/><div><label>CORE DISCIPLINE</label><h4>Software Development</h4><p>Building useful, maintainable digital products.</p></div></div>
        <div className="glass-panel mini-panel"><Palette/><div><label>CREATIVE LENS</label><h4>Design & Experience</h4><p>Bringing clarity and character to interfaces.</p></div></div>
        <div className="quote-panel"><span>“</span><p>Curiosity turns ideas into experiments. Consistency turns experiments into experience.</p><small>PERSONAL OPERATING PRINCIPLE</small></div>
      </div></div>
    </div>
  </motion.section>
}
