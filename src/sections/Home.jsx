import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Crosshair, Scan, ShieldCheck } from 'lucide-react'
import HeroScene from '../components/HeroScene'
import { profile, projects } from '../data/portfolio'

export default function Home({ onNavigate }) {
  return <div className="home-layout">
    <div className="hero-copy">
      <div className="eyebrow"><span className="pulse-dot"/> DIGITAL IDENTITY VERIFIED <span className="eyebrow-line"/></div>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>BUILDING<br/><em>DIGITAL</em><br/>POSSIBILITIES<span className="accent-dot">.</span></motion.h1>
      <p className="hero-name">I'M <strong>{profile.name.toUpperCase()}</strong></p>
      <p className="hero-description">{profile.role} crafting thoughtful web experiences through code, design and curiosity.</p>
      <div className="hero-actions">
        <button className="btn-neon" onClick={() => onNavigate('projects')}>EXPLORE MISSIONS <ArrowUpRight size={16}/></button>
        <a className="btn-ghost" href="/resume/Yadnesh_Naik_New_CV.pdf" download>DOWNLOAD CV <ArrowDownRight size={16}/></a>
      </div>
      <div className="hero-metrics">
        <div><strong>04</strong><span>FEATURED PROJECTS</span></div>
        <div><strong>05<span>+</span></strong><span>TECH CATEGORIES</span></div>
        <div><strong>01</strong><span>CREATIVE MINDSET</span></div>
      </div>
    </div>
    <div className="hero-visual"><div className="orbit-label orbit-one"><Scan size={13}/> HOLOGRAPHIC INTERFACE</div><HeroScene/><div className="orbit-label orbit-two"><Crosshair size={13}/> CORE FREQUENCY: STABLE</div></div>
    <div className="home-bottom">
      <div className="scroll-hint"><span className="scroll-line"/> SCROLL TO EXPLORE</div>
      <div className="system-note"><ShieldCheck size={14}/> PERSONAL PORTFOLIO / {projects.length} MISSIONS ARCHIVED</div>
    </div>
  </div>
}
