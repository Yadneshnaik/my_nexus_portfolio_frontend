import { Activity, UserRound, Cpu, Layers3, History, Radio, Github, Linkedin, Instagram, Menu, X , Palette} from 'lucide-react'
import { profile } from '../data/portfolio';
import '../styles/sidebar.css';

const nav = [
  ['home', 'SYS-01', 'Command Center', Activity],
  ['about', 'SYS-02', 'Identity Profile', UserRound],
  ['skills', 'SYS-03', 'Tech Arsenal', Cpu],
  ['projects', 'SYS-04', 'Mission Control', Layers3],
  ['experience', 'SYS-05', 'Mission Logs', History],
  ['work', 'SYS-06', 'Work Experience', Palette],
  ['contact', 'SYS-07', 'Communication', Radio]
];

export default function Sidebar({ active, onNavigate, mobileOpen, setMobileOpen }) {
  return <>
    <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X /> : <Menu />}</button>
    {mobileOpen && <div className="mobile-scrim" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div
  className="brand-lockup"
  onClick={() => onNavigate('home')}
  role="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onNavigate('home');
    }
  }}
  title="Go to Home"
>
  <div className="brand-icon">YN</div>

  <div>
    <strong>Yadnesh Naik</strong>
    <small>PERSONAL OPERATING SYSTEM</small>
  </div>
</div>
      <div className="side-label">NAVIGATION MODULES</div>
      <nav className="side-nav">
        {nav.map(([id, code, label, Icon]) => <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => { onNavigate(id); setMobileOpen(false) }}>
          <Icon size={17} /><span className="nav-code">{code}</span><span>{label}</span>{active === id && <i />}
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="availability"><span className="pulse-dot" /><div><b>OPEN TO OPPORTUNITIES</b><small>STATUS: AVAILABLE</small></div></div>
        <div className="social-row">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a>
        </div>
        <small className="copyright">© {new Date().getFullYear()} YADNESH NAIK</small>
      </div>
    </aside>
  </>
}
