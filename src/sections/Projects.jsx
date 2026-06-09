import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, ChevronRight } from 'lucide-react'

const TECH_LOGOS = {
  'Python':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'Flask':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
  'React':        'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Chart.js':     'https://www.chartjs.org/img/chartjs-logo.svg',
  'Node.js':      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express':      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'MongoDB':      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'JWT':          'https://jwt.io/img/pic_logo.svg',
  'FastAPI':      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'HuggingFace':  'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
  'Streamlit':    'https://streamlit.io/images/brand/streamlit-mark-color.svg',
  'SQLite':       'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
  'Scikit-learn': 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg',
  'Leaflet.js':   'https://leafletjs.com/docs/images/logo.png',
  'Leaflet':      'https://leafletjs.com/docs/images/logo.png',
  'OpenAI GPT':   'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
  'MERN':         'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Roboflow AI':  'https://avatars.githubusercontent.com/u/53104868?s=200&v=4',
}

const PROJECTS = [
 
  {
    id: '01',
    title: 'Farmer Marketplace',
    emoji: '🌾',
    desc: 'Full-stack agriculture trading platform connecting farmers directly with buyers. Features product marketplace, harvest-based pre-orders, group buying system, shared cart, and complete order tracking.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    code: 'https://github.com/Preethika092007/AgriNest.git',
    live: 'https://agri-nest.vercel.app/',
    color: '#22c55e',
  },
  {
    id: '02',
    title: 'HomeHaven E-Commerce',
    emoji: '🏠',
    desc: 'Furniture and home decor e-commerce platform with product catalog, cart system using React Context, protected routes, and admin product management APIs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    code: 'https://github.com/Preethika092007/homehaven.git',
    live: 'https://homehaven-pied.vercel.app/',
    color: '#f59e0b',
  },
  {
    id: '03',
    title: 'AI Smart Water Monitoring',
    emoji: '💧',
    desc: 'Real-time IoT-based water quality monitoring system with anomaly detection, simulated sensor data, REST API backend, and live analytics dashboard with interactive charts.',
    tech: ['Python', 'Flask', 'React', 'Chart.js'],
    code: 'https://github.com/Preethika092007/smartwatermonitor.git',
    live: '#',
    color: '#00c6ff',
  },
  {
    id: '04',
    title: 'AI Customer Feedback Analyzer',
    emoji: '💬',
    desc: 'AI-powered sentiment analysis and response generator using DistilBERT for sentiment, BART for text summarization, DialoGPT for AI response generation, and SQLite for feedback storage.',
    tech: ['FastAPI', 'HuggingFace', 'Streamlit', 'SQLite'],
    code: 'https://github.com/Preethika092007/feedback-analyser.git',
    live: '#',
    color: '#a855f7',
  },
  {
    id: '05',
    title: 'SafeRoadAI',
    emoji: '🛣️',
    desc: 'Machine learning-based road accident hotspot detection system using DBSCAN clustering, interactive heatmaps on Leaflet maps, risk classification (High/Medium/Low), and dashboard analytics.',
    tech: ['Flask', 'Scikit-learn', 'Leaflet.js', 'Chart.js'],
    code: 'https://github.com/Preethika092007/SafeRoadAI.git',
    live: '#',
    color: '#ef4444',
  },
  {
    id: '06',
    title: 'AI Exam Analyzer',
    emoji: '📝',
    desc: 'Adaptive examination system where difficulty changes dynamically based on performance. Includes AI-generated question papers, anti-cheating system, performance analytics, and weak topic detection.',
    tech: ['Node.js', 'MongoDB', 'React', 'OpenAI GPT'],
    code: 'https://github.com/Preethika092007/examanalyzer.git',
    live: '#',
    color: '#06b6d4',
  },
  {
    id: '07',
    title: 'CivicWatch',
    emoji: '🏙️',
    desc: 'Crowdsourced civic issue and disaster reporting platform with AI image-based issue detection, complaint lifecycle tracking, heatmap of civic issues, role-based dashboard, and auto-escalation.',
    tech: ['MERN', 'Roboflow AI', 'Leaflet'],
    code: '#',
    live: '#',
    color: '#84cc16',
  },
]

function ProjectRow({ project, index }) {
  const ref = useRef()
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const isEven = index % 2 === 0
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="proj-row"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Number */}
      <motion.div
        className="proj-number"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.1, type: 'spring', stiffness: 200 }}
        style={{ color: project.color }}
      >
        {project.id}
      </motion.div>

      {/* Card — alternates left/right */}
      <motion.div
        className={`proj-card-wrap ${isEven ? 'proj-even' : 'proj-odd'}`}
        initial={{ opacity: 0, x: isEven ? -80 : 80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="proj-card-v2"
          animate={hovered ? { boxShadow: `0 0 50px ${project.color}28, 0 0 0 1px ${project.color}30` } : { boxShadow: '0 0 0 1px rgba(255,255,255,0.07)' }}
          transition={{ duration: 0.35 }}
        >
          {/* Top accent line */}
          <motion.div
            className="proj-accent-line"
            style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          />

          {/* Emoji + Title row */}
          <div className="proj-header-row">
            <motion.span
              className="proj-emoji"
              animate={hovered ? { rotate: [0, -10, 10, 0], scale: 1.15 } : { rotate: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {project.emoji}
            </motion.span>
            <h3 className="proj-title-v2" style={{ color: project.color }}>{project.title}</h3>
          </div>

          {/* Description */}
          <motion.p
            className="proj-desc-v2"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            {project.desc}
          </motion.p>

          {/* Tech badges with logos */}
          <div className="proj-tech-row">
            {project.tech.map((t, i) => (
              <motion.span
                key={t}
                className="tech-badge-v2"
                style={{ borderColor: `${project.color}40`, color: project.color }}
                initial={{ opacity: 0, y: 8 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.4 + i * 0.07 }}
                whileHover={{ scale: 1.1, backgroundColor: `${project.color}18` }}
              >
                {TECH_LOGOS[t] && (
                  <img
                    src={TECH_LOGOS[t]}
                    alt={t}
                    className="tech-badge-logo"
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                )}
                {t}
              </motion.span>
            ))}
          </div>

          {/* Links */}
          <div className="proj-links-row">
            {project.code !== '#' && (
              <motion.a
                href={project.code}
                target="_blank"
                rel="noreferrer"
                className="proj-link-btn"
                style={{ borderColor: `${project.color}50`, color: project.color }}
                whileHover={{ scale: 1.06, backgroundColor: `${project.color}15`, x: 4 }}
                whileTap={{ scale: 0.96 }}
              >
                <Github size={14} /> View Code <ChevronRight size={13} />
              </motion.a>
            )}
            {project.live !== '#' && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="proj-link-btn proj-link-solid"
                style={{ background: project.color }}
                whileHover={{ scale: 1.06, x: 4 }}
                whileTap={{ scale: 0.96 }}
              >
                <ExternalLink size={14} /> Live Demo <ChevronRight size={13} />
              </motion.a>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Connector line to next */}
      {index < PROJECTS.length - 1 && (
        <motion.div
          className="proj-connector"
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{ background: `linear-gradient(180deg, ${project.color}60, ${PROJECTS[index + 1].color}40)` }}
        />
      )}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">🚀 Projects</h2>
          <p className="section-sub">Real-world AI, full-stack, and data science builds — scroll to explore.</p>
        </motion.div>

        <div className="projects-timeline">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
