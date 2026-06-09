import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: '💧 AI Smart Water Monitoring System',
    desc: 'Real-time IoT-based water quality monitoring system with anomaly detection, simulated sensor data, REST API backend, and live dashboard with charts.',
    tech: ['Python', 'Flask', 'React', 'Chart.js'],
    live: '#',
    code: 'https://github.com/Preethika092007/smart-water-web-ui-96191f9a'
  },
  {
    title: '🌾 Farmer Marketplace',
    desc: 'Full-stack agriculture trading platform connecting farmers with buyers. Features product marketplace, pre-order system, group buying, shared cart, and order tracking.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://agri-nest.vercel.app/',
    code: 'https://github.com/Preethika092007/AgriNest.git'
  },
  {
    title: '🏠 HomeHaven (E-Commerce)',
    desc: 'Furniture and home decor e-commerce platform with product catalog, cart system (React Context), protected routes, and admin product APIs.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://homehaven-pied.vercel.app/',
    code: 'https://github.com/Preethika092007/homehaven.git'
  },
  {
    title: '💬 AI Customer Feedback Analyzer',
    desc: 'AI-powered sentiment analysis and response generator using DistilBERT, BART summarization, DialoGPT responses, and SQLite feedback storage.',
    tech: ['FastAPI', 'HuggingFace', 'Streamlit', 'SQLite'],
    live: '#',
    code: '#'
  },
  {
    title: '🛣️ SafeRoadAI',
    desc: 'ML-based road accident hotspot detection with DBSCAN clustering, heatmaps on map, risk classification (High/Medium/Low), and dashboard analytics.',
    tech: ['Flask', 'Scikit-learn', 'Leaflet.js', 'Chart.js'],
    live: '#',
    code: '#'
  },
  {
    title: '📝 AI Exam Analyzer',
    desc: 'Adaptive exam system with dynamic difficulty, AI-generated question papers, anti-cheating system, performance analytics, and weak topic detection.',
    tech: ['Node.js', 'Express', 'MongoDB', 'React', 'OpenAI GPT'],
    live: 'https://examanalyzer-beta.vercel.app/',
    code: 'https://github.com/Preethika092007/examanalyzer.git'
  },
  {
    title: '🏙️ CivicWatch',
    desc: 'Crowdsourced civic issue & disaster reporting with AI image-based detection, complaint lifecycle tracking, heatmap, role-based dashboard, and auto-escalation.',
    tech: ['React', 'Node.js', 'MongoDB', 'Roboflow AI', 'Leaflet'],
    live: '#',
    code: '#'
  },
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="text-gray-400 mb-10">
          A collection of my major works — blending AI, full-stack development, and real-world problem solving.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 20,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <div style={{ marginTop: 4 }}>
                <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#bbb', marginBottom: 10, lineHeight: 1.6 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  {p.code !== '#' && (
                    <motion.a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'rgba(255,255,255,0.05)',
                        color: '#0ea5e9',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        border: '1px solid rgba(0,255,255,0.1)',
                        textDecoration: 'none'
                      }}
                    >
                      <Github size={14} /> Code
                    </motion.a>
                  )}
                  {p.live !== '#' && (
                    <motion.a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.08 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                        color: '#fff',
                        padding: '6px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: 'none'
                      }}
                    >
                      <ExternalLink size={14} /> Live
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
