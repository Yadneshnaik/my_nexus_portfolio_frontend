import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, Github, Linkedin, Instagram, MapPin, Radio } from 'lucide-react'
import { profile } from '../data/portfolio'

const initial = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [form, setForm] = useState(initial)
  const [state, setState] = useState({ loading: false, message: '', error: false })
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    setState({ loading: true, message: '', error: false })
    try {
      const base = import.meta.env.VITE_API_URL || 'https://my-nexus-portfolio-backend.onrender.com'
      const response = await fetch(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to send message.')
      setState({ loading: false, message: 'Transmission received. Thank you for reaching out.', error: false })
      setForm(initial)
    } catch (err) {
      setState({ loading: false, message: `${err.message} Check that the API and database are running.`, error: true })
    }
  }
  return <motion.section className="module-section" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
    <div className="section-heading"><div><span className="eyebrow">SYS-06 / SECURE CHANNEL</span><h2>OPEN A <em>CHANNEL</em></h2><p>Have an opportunity, collaboration or interesting idea? Send a transmission.</p></div><Radio className="heading-icon"/></div>
    <div className="row g-4">
      <div className="col-lg-5"><div className="glass-panel contact-info"><div className="contact-orb"><Radio size={30}/></div><span className="eyebrow">COMMUNICATION UPLINK</span><h3>Let's build<br/><em>something useful.</em></h3><p>I'm open to discussing development opportunities, creative collaborations and interesting projects.</p>
        <a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}</a><div className="contact-location"><MapPin size={17}/>{profile.location}</div>
        <div className="social-row large"><a href={profile.github} target="_blank" rel="noreferrer"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/></a><a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram/></a></div>
      </div></div>
      <div className="col-lg-7"><form className="glass-panel contact-form" onSubmit={submit}><div className="eyebrow mb-4">NEW TRANSMISSION / FORM 001</div>
        <div className="row g-3"><div className="col-md-6"><label>Your name</label><input name="name" value={form.name} onChange={update} required maxLength="80" placeholder="Enter your name"/></div><div className="col-md-6"><label>Email address</label><input type="email" name="email" value={form.email} onChange={update} required maxLength="120" placeholder="you@example.com"/></div><div className="col-12"><label>Subject</label><input name="subject" value={form.subject} onChange={update} required maxLength="120" placeholder="What would you like to discuss?"/></div><div className="col-12"><label>Message</label><textarea name="message" value={form.message} onChange={update} required minLength="10" maxLength="3000" rows="5" placeholder="Write your message..."/></div></div>
        {state.message && <div className={`form-feedback ${state.error ? 'error' : ''}`}>{state.message}</div>}
        <button className="btn-neon mt-4" disabled={state.loading}>{state.loading ? 'TRANSMITTING...' : 'SEND TRANSMISSION'} <Send size={15}/></button>
        <small className="form-note">Your message is sent to the portfolio API. Do not include sensitive information.</small>
      </form></div>
    </div>
  </motion.section>
}
