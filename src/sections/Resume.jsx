import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const SKILLS = ['Python','C','C++','Java','SQL','Machine Learning','Data Analysis','Flask','Streamlit','React','Node.js','MongoDB','Power BI','Tableau','Git','GitHub','VS Code']

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="section-inner">
        <motion.div {...fadeUp()} className="section-header">
          <h2 className="section-title">📄 Resume</h2>
          <p className="section-sub">My journey, education, and experience.</p>
        </motion.div>

        {/* Profile */}
        <motion.div {...fadeUp(0.1)} className="resume-card resume-profile">
          <div>
            <h3 className="resume-name">👩‍💻 PREETHIKA S</h3>
            <p>B.Tech AI &amp; Data Science · Sri Eshwar College of Engineering</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>📍 Dindigul, Tamil Nadu · ✉️ preethi11922@gmail.com</p>
          </div>
          <div className="resume-summary">
            <strong style={{ color: 'var(--accent)' }}>Summary</strong>
            <p style={{ marginTop: 6 }}>AI &amp; Data Science student passionate about Machine Learning, Data Analytics, and AI-driven applications. Experienced in Python, Flask, Streamlit, MERN stack, and data visualization tools.</p>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div {...fadeUp(0.2)} className="resume-card">
          <h4 className="resume-section-title">🎓 Education</h4>
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div>
              <strong>B.Tech Artificial Intelligence &amp; Data Science</strong>
              <p>Sri Eshwar College of Engineering, Coimbatore · 2024–2028</p>
              <p style={{ color: 'var(--accent)' }}>CGPA: 8.4 (Pursuing)</p>
            </div>
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div {...fadeUp(0.3)} className="resume-card">
          <h4 className="resume-section-title">🗂️ Experience &amp; Activities</h4>
          {[
            { role: 'Treasurer', org: 'Sri Eshwar Toastmasters Club', period: 'Jan 2026 – Jun 2026', desc: 'Managed club operations and finance.' },
            { role: 'Hackathon Selected (Round 1)', org: 'Caterpillar Hackathon', period: '2026', desc: 'Selected in the first round of a competitive national hackathon.' },
          ].map((e, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div>
                <strong>{e.role}</strong> · <span style={{ color: 'var(--accent)' }}>{e.org}</span>
                <p>{e.period}</p>
                <p style={{ color: 'rgba(255,255,255,0.55)' }}>{e.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Projects */}
        <motion.div {...fadeUp(0.4)} className="resume-card">
          <h4 className="resume-section-title">💼 Projects</h4>
          <ul className="resume-project-list">
            {['AI Smart Water Monitoring System (Python, Flask, React)','Farmer Marketplace — Full-Stack MERN','HomeHaven — E-Commerce Web App','AI Customer Feedback Analyzer (FastAPI, HuggingFace)','SafeRoadAI — Accident Hotspot Predictor','AI Exam Analyzer — Adaptive Exam System','CivicWatch — Civic Issue Reporting Platform'].map((p, i) => (
              <motion.li key={i} whileHover={{ x: 6, color: 'var(--accent)' }}>{p}</motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div {...fadeUp(0.5)} className="resume-card">
          <h4 className="resume-section-title">⚙️ Skills</h4>
          <div className="resume-skills">
            {SKILLS.map((s) => (
              <motion.span key={s} whileHover={{ scale: 1.1, background: 'rgba(124,58,237,0.3)' }} className="skill-chip">{s}</motion.span>
            ))}
          </div>
        </motion.div>

        {/* Download Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}
        >
          <motion.a
            href="/resume.pdf"
            download="Preethika_S_Resume.pdf"
            whileHover={{ scale: 1.06, boxShadow: '0 0 30px rgba(124,58,237,0.5)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
              color: '#fff', textDecoration: 'none',
              padding: '14px 36px', borderRadius: 12,
              fontWeight: 700, fontSize: '1rem', letterSpacing: 0.4,
              boxShadow: '0 0 20px rgba(124,58,237,0.3)',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>⬇️</span> Download Resume
          </motion.a>
        </motion.div>

        {/* Links */}
        <motion.div {...fadeUp(0.6)} style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 32, flexWrap: 'wrap' }}>
          {[{ name: '💻 GitHub', link: 'https://github.com/Preethika092007' }, { name: '💼 LinkedIn', link: 'https://www.linkedin.com/in/preethika-s-3b10a3324/' }, { name: '📧 Email', link: 'mailto:preethi11922@gmail.com' }].map((l) => (
            <motion.a key={l.name} href={l.link} target="_blank" rel="noreferrer" whileHover={{ scale: 1.1, color: 'var(--accent)' }} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontWeight: 600, fontSize: 15 }}>{l.name}</motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
