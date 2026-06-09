import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CERTS = [
  { title: 'C Training', org: 'Training Certificate', img: '/certs/ctraining.jpeg' },
  { title: 'C++ Training', org: 'Training Certificate', img: '/certs/cpptraining.png' },
  { title: 'Data Structures', org: 'Course Certificate', img: '/certs/datastructure.jpeg' },
  { title: 'Generative AI', org: 'AI Certificate', img: '/certs/genai .jpeg' },
  { title: 'Master Gen AI', org: 'Udemy', img: '/certs/mastergenai in udemy.jpeg' },
  { title: 'MERN Internship', org: 'Internship Certificate', img: '/certs/mernintern.jpeg' },
  { title: 'NPTEL EDS', org: 'NPTEL', img: '/certs/nptelds.jpeg' },
]

export default function Certificates() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="certificates" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="section-title">🏅 Certificates</h2>
          <p className="section-sub">Courses, training, and recognitions.</p>
        </motion.div>

        <div className="certs-grid">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(124,58,237,0.3)' }}
              className="cert-card"
              onClick={() => setSelected(c)}
            >
              <img src={c.img} alt={c.title} className="cert-img" />
              <div className="cert-info">
                <strong>{c.title}</strong>
                <span>{c.org}</span>
              </div>
              <button className="cert-view-btn">View ↗</button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected.img}
              alt={selected.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
