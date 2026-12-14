export const profile = {
  name: 'Yadnesh Naik',
  shortName: 'YN',
  role: 'Full-Stack Developer',
  subtitle: 'Graphic Designer · Creative Technologist',
  email: 'naikyadnesh9@gmail.com',
  location: 'Goa, India',
  github: 'https://github.com/Yadneshnaik',
  linkedin: 'https://www.linkedin.com/in/yadnesh-naik-286a6b235/',
  instagram: 'https://www.instagram.com/hoganvibes?lqvp=MWl6ejlicGd3ZHFrcQ==',
  summary: "I'm a developer and creative designer passionate about building modern digital experiences. I enjoy combining software development, technology and visual creativity to solve real-world problems."
}

export const skills = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap 5'] },
  { group: 'Backend', items: ['PHP', 'Laravel', 'Node.js', 'Express.js'] },
  { group: 'Database', items: ['MySQL', 'MongoDB'] },
  { group: 'Design', items: ['Figma', 'Photoshop', 'UI/UX Design', 'Graphic Design'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman'] }
]

export const projects = [
  {
    id: '01', title: 'Amazon Clone', category: 'Full Stack', status: 'FEATURED',
    description: 'An e-commerce application concept with authentication, product browsing, shopping cart and checkout workflows.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    challenge: 'Build a familiar shopping experience with connected frontend and backend workflows.',
    solution: 'Structured the application around reusable UI components, API routes and persistent data models.',
  },
  {
    id: '02', title: 'Refurbished E-commerce', category: 'Backend', status: 'CASE STUDY',
    description: 'A refurbished-products shopping platform with an administration panel, CRUD operations and order management.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    challenge: 'Organize product and order administration for a refurbished-products storefront.',
    solution: 'Used Laravel application structure and MySQL persistence for catalog and order workflows.',
  },
]

export const timeline = [
  { date: 'CURRENT', title: 'Master of Science in Information Technology', place: 'Currently pursuing', detail: 'Continuing studies in information technology.' },
  { date: 'JAN 2026 — MAY 2026', title: 'Graphic Designer', place: 'Mental Graphiks', detail: 'Professional experience in graphic design and visual communication.' },
  { date: '2024 — 2025', title: 'Post Graduate Diploma in Computer Applications', place: 'Goa University · Parvatibai Chowgule College', detail: 'PGDCA.' },
  { date: '2023 — 2024', title: 'Graphic Design & UI/UX Course', place: 'Goa University · Parvatibai Chowgule College', detail: 'Focused learning in graphic design and user experience.' },
  { date: '2020 — 2023', title: 'B.Voc Software Development', place: 'Goa University · Parvatibai Chowgule College', detail: 'Undergraduate studies in software development.' }
]
