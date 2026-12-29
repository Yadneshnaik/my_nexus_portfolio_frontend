
import { motion } from 'framer-motion';
import {
  Briefcase,
  CalendarDays,
  Palette,
  Image,
  Film,
  Video,
  Sparkles
} from 'lucide-react';

import '../styles/work.css';

const experience = {
  role: 'Graphic Designer',
  company: 'Mental Grafikx',
  startDate: '1 January 2026',
  endDate: '31 May 2026',
  duration: '5 Months',

  description:
    'Worked as a Graphic Designer, creating creative visual content, graphic designs and video-editing projects using professional Adobe creative software.',

  responsibilities: [
    'Created graphic designs and visual content using Adobe Photoshop.',
    'Designed illustrations and creative assets using Adobe Illustrator.',
    'Edited and produced videos using Adobe Premiere Pro.',
    'Created motion graphics and visual effects using Adobe After Effects.',
    'Performed video editing, transitions, effects and post-production.'
  ],

  skills: [
    'Graphic Design',
    'Video Editing',
    'Motion Graphics',
    'Visual Communication',
    'Creative Design'
  ]
};

const tools = [
  { name: 'Adobe Photoshop', icon: Image },
  { name: 'Adobe Illustrator', icon: Palette },
  { name: 'Adobe Premiere Pro', icon: Film },
  { name: 'Adobe After Effects', icon: Video }
];

export default function Work() {
  return (
    <motion.section
      className="module-section"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">SYS-06 / WORK EXPERIENCE</span>
          <h2>WORK <em>PROFILE</em></h2>
          <p>My professional graphic design and video-editing experience.</p>
        </div>

        <Briefcase className="heading-icon" />
      </div>

      <motion.div
        className="glass-panel experience-card"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        <div className="experience-top">
          <div className="experience-icon">
            <Briefcase size={25} />
          </div>

          <div className="experience-title">
            <span className="eyebrow">
              PROFESSIONAL WORK EXPERIENCE
            </span>
            <h3>{experience.role}</h3>
            <h4>{experience.company}</h4>
          </div>
        </div>

        <div className="experience-meta">
          <span>
            <CalendarDays size={15} />
            {experience.startDate} – {experience.endDate}
          </span>

          <span className="experience-duration">
            {experience.duration}
          </span>
        </div>

        <p className="experience-description">
          {experience.description}
        </p>

        <h4 className="experience-subheading">
          <Sparkles size={16} /> Responsibilities
        </h4>

        <ul className="experience-list">
          {experience.responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h4 className="experience-subheading">
          Software & Creative Tools
        </h4>

        <div className="experience-tools">
          {tools.map(({ name, icon: Icon }) => (
            <span className="experience-tool" key={name}>
              <Icon size={16} />
              {name}
            </span>
          ))}
        </div>

        <h4 className="experience-subheading">
          Professional Skills
        </h4>

        <div className="experience-skills">
          {experience.skills.map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
