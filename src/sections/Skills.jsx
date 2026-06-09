import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const SKILLS = [
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'C', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
  { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Power BI', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },
  { name: 'Streamlit', logo: 'https://streamlit.io/images/brand/streamlit-mark-color.svg' },
  { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
]

const ROWS = [
  [
    { title: 'Programming Languages', items: ['Python', 'C', 'C++', 'Java', 'SQL'] },
    { title: 'Frameworks & Tools', items: ['Flask', 'Streamlit', 'React', 'Node.js'] },
    { title: 'Data & Databases', items: ['MongoDB', 'SQL', 'Power BI', 'Tableau'] },
    { title: 'Dev Tools', items: ['Git', 'GitHub', 'VS Code'] },
  ],
  [
    { title: 'Core Concepts', items: ['Machine Learning', 'Data Analysis', 'AI Integration', 'Dashboard Dev', 'Full-Stack Dev'] },
    { title: 'Soft Skills', items: ['Teamwork', 'Problem Solving', 'Adaptability', 'Communication', 'Leadership'] },
  ],
]

export default function Skills() {
  const stageRef = useRef()
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const circles = Array.from(stage.querySelectorAll('.skill-orb'))
    const rect = stage.getBoundingClientRect()
    const placed = []
    const noOverlap = (x, y, size) => placed.some((p) => Math.hypot(p.x - x, p.y - y) < p.size / 2 + size / 2 + 30)
    circles.forEach((c) => {
      const size = c.offsetWidth; let x, y, t = 0
      do { x = Math.random() * (rect.width - size - 10); y = Math.random() * (rect.height - size - 10); t++ } while (noOverlap(x, y, size) && t < 120)
      placed.push({ x, y, size })
      c.style.left = x + 'px'; c.style.top = y + 'px'
      const dx = (Math.random() - 0.5) * 80, dy = (Math.random() - 0.5) * 80
      c.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${dx}px,${dy}px)` }], { duration: 5000 + Math.random() * 2000, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' })
    })
  }, [])

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="section-header">
          <h2 className="section-title">🛠️ Skills</h2>
          <p className="section-sub">Technologies and tools I work with.</p>
        </motion.div>

        {/* Floating Orbs */}
        <motion.div ref={stageRef} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="skills-stage">
          {SKILLS.map((s, i) => (
            <motion.div key={s.name} className="skill-orb" initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }} whileHover={{ scale: 1.3, boxShadow: '0 0 30px rgba(124,58,237,0.7)' }}>
              <img src={s.logo} alt={s.name} className="orb-img" />
              <span className="orb-label">{s.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill table */}
        <div className="skills-table">
          {ROWS.map((row, ri) => (
            <div key={ri} className="skills-row">
              {row.map((col, ci) => (
                <motion.div key={col.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (ri + ci) * 0.08 }} whileHover={{ scale: 1.03 }} className="skill-box">
                  <h3>{col.title}</h3>
                  <ul>
                    {col.items.map((item) => (
                      <motion.li key={item} whileHover={{ x: 6, color: '#7c3aed' }}>{item}</motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
