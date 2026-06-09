import React from 'react'
import { motion } from 'framer-motion'
import { FaUniversity, FaGraduationCap, FaSchool } from 'react-icons/fa'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="section-header">
          <h2 className="section-title">👤 About Me</h2>
          <p className="section-sub">Who I am and what drives me.</p>
        </motion.div>

        <div className="about-split">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: 'easeOut' }} className="about-left">
            <p className="about-para">
              Hi, I'm <strong>Preethika S</strong> — a B.Tech <strong>Artificial Intelligence &amp; Data Science</strong> student at <strong>Sri Eshwar College of Engineering</strong>.
            </p>
            <p className="about-para">
              I'm passionate about Machine Learning, Data Analytics, and building AI-driven applications that solve real-world problems.
            </p>
            <p className="about-para" style={{ color: 'rgba(255,255,255,0.55)' }}>
              1st-year student with hands-on project experience in ML, full-stack development, and data visualization. Always learning, always building.
            </p>
            <div className="about-badges">
              {['Toastmasters Treasurer', 'Caterpillar Hackathon Finalist', 'Active AI/ML Builder'].map((b) => (
                <motion.span key={b} whileHover={{ scale: 1.06 }} className="about-badge">{b}</motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: 'easeOut' }} className="about-right">
            {[
              { icon: <FaUniversity size={32} color="var(--accent)" />, title: 'B.Tech AI & DS', sub: 'Sri Eshwar College of Engineering', detail: '2024–2028 · CGPA: 8.4' },
              { icon: <FaGraduationCap size={30} color="var(--accent)" />, title: 'Achievements', sub: 'Treasurer — Toastmasters Club · Caterpillar Hackathon Finalist', detail: 'Jan 2026 – Jun 2026 · 2026' },
              { icon: <FaSchool size={28} color="var(--accent)" />, title: 'What I Do', sub: 'ML Dev · Full-Stack · Data Analysis · AI Integration · Dashboards', detail: 'Building real-world AI solutions' },
            ].map((c, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(124,58,237,0.2)' }} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.5 }} className="about-card">
                {c.icon}
                <div>
                  <strong style={{ color: 'var(--accent)', fontSize: '1.05rem' }}>{c.title}</strong>
                  <p style={{ margin: '4px 0 2px', color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>{c.sub}</p>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.82rem' }}>{c.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
