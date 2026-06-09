import React from 'react'
import { motion } from 'framer-motion'
const photo = '/photo.jpeg'
const githubLogo = '/github.png'
const linkedinLogo = '/linkedin.png'
const gmailLogo = '/gmail.png'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const TAGS = ['AI & Data Science Student', 'Machine Learning Enthusiast', 'Data Analyst', 'Full-Stack Developer', 'AI Application Builder']
const SOCIALS = [
  { img: githubLogo, title: 'GitHub', link: 'https://github.com/Preethika092007' },
  { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/preethika-s-3b10a3324/' },
  { img: gmailLogo, title: 'Email', link: 'mailto:preethi11922@gmail.com', mailto: true },
]

export default function Home() {
  return (
    <section id="home" className="section home-section">
      {/* Blob BG */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="home-inner">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="home-photo-wrap"
        >
          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} className="photo-ring-spin" />
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="photo-float">
            <img src={photo} alt="Preethika S" className="profile-photo" />
          </motion.div>
        </motion.div>

        {/* Info */}
        <div className="home-info">
          <motion.p {...fadeUp(0.1)} className="home-greeting">Hi, I'm</motion.p>
          <motion.h1 {...fadeUp(0.2)} className="home-name">
            Preethika S
          </motion.h1>
          <motion.p {...fadeUp(0.3)} className="home-tagline">
            AI &amp; Data Science student passionate about Machine Learning, AI applications, and solving real-world problems.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="home-tags">
            {TAGS.map((t, i) => (
              <motion.span key={i} whileHover={{ scale: 1.06, borderColor: 'var(--accent)' }} className="tag">{t}</motion.span>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.5)} className="info-cards">
            {[
              { label: '📍 Location', value: 'Dindigul, Tamil Nadu' },
              { label: '💼 Focus', value: 'AI/ML, Data Science' },
              { label: '📧 Email', value: 'preethi11922@gmail.com' },
            ].map((c, i) => (
              <motion.div key={i} whileHover={{ y: -4, boxShadow: '0 0 20px rgba(124,58,237,0.2)' }} className="info-card">
                <strong>{c.label}</strong>
                <p>{c.value}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.6)} className="home-socials">
            {SOCIALS.map((s, i) => (
              <motion.a
                key={i}
                href={s.link}
                target={s.mailto ? '_self' : '_blank'}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img src={s.img} alt={s.title} className="social-ico" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
