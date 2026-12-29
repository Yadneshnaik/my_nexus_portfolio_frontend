import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Instagram,
  MapPin,
  Radio
} from 'lucide-react';
import { profile } from '../data/portfolio';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [state, setState] = useState({
    loading: false,
    message: '',
    error: false
  });

  const update = event => {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  };

  const submit = async event => {
    event.preventDefault();

    setState({ loading: true, message: '', error: false });

    // VITE_API_URL should be the base URL, e.g.
    // https://your-service.onrender.com
    const baseUrl = (import.meta.env.VITE_API_URL ||
      'https://my-nexus-portfolio-backend.onrender.com').replace(/\/+$/, '');

    try {
      const response = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status}).`);
      }

      setState({
        loading: false,
        message: data.message || 'Transmission received. Thank you for reaching out.',
        error: false
      });
      setForm(initialForm);
    } catch (error) {
      console.error('Contact API error:', error);

      setState({
        loading: false,
        message: error.message === 'Failed to fetch'
          ? 'Cannot reach the portfolio API. Check the Render service, API URL and CORS settings.'
          : error.message,
        error: true
      });
    }
  };

  return (
    <motion.section
      className="module-section"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">SYS-06 / SECURE CHANNEL</span>
          <h2>OPEN A <em>CHANNEL</em></h2>
          <p>Have an opportunity, collaboration or interesting idea? Send a transmission.</p>
        </div>
        <Radio className="heading-icon" />
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="glass-panel contact-info">
            <div className="contact-orb"><Radio size={30} /></div>
            <span className="eyebrow">COMMUNICATION UPLINK</span>
            <h3>Let's build<br /><em>something useful.</em></h3>
            <p>
              I'm open to discussing development opportunities, creative
              collaborations and interesting projects.
            </p>

            <a href={`mailto:${profile.email}`}>
              <Mail size={17} /> {profile.email}
            </a>

            <div className="contact-location">
              <MapPin size={17} /> {profile.location}
            </div>

            <div className="social-row large">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram />
              </a>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <form className="glass-panel contact-form" onSubmit={submit}>
            <div className="eyebrow mb-4">NEW TRANSMISSION / FORM 001</div>

            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Enter your name"
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  required
                  maxLength={120}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>

              <div className="col-12">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  required
                  maxLength={120}
                  placeholder="What would you like to discuss?"
                />
              </div>

              <div className="col-12">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  placeholder="Write your message..."
                />
              </div>
            </div>

            {state.message && (
              <div
                className={`form-feedback ${state.error ? 'error' : ''}`}
                role="status"
                aria-live="polite"
              >
                {state.message}
              </div>
            )}

            <button className="btn-neon mt-4" type="submit" disabled={state.loading}>
              {state.loading ? 'TRANSMITTING...' : 'SEND TRANSMISSION'}
              <Send size={15} />
            </button>

            <small className="form-note">
              Your message is sent to the portfolio API. Do not include sensitive information.
            </small>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
