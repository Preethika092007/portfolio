import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from 'emailjs-com'

const githubLogo  = '/github.png'
const linkedinLogo = '/linkedin.png'
const gmailLogo   = '/gmail.png'

const SOCIALS = [
  { img: githubLogo,   title: 'GitHub',   link: 'https://github.com/Preethika092007', mailto: false },
  { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/preethika-s-3b10a3324/', mailto: false },
  { img: gmailLogo,    title: 'Email',    link: 'mailto:preethi11922@gmail.com', mailto: true },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const [success, setSuccess] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (!form.name || !form.contact || !form.subject || !form.message) { setStatus('⚠️ Please fill all fields.'); return }
    setStatus('Sending...')
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      { from_name: form.name, contact_info: form.contact, subject: form.subject, message: form.message },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    ).then(
      () => { setSuccess(true); setStatus(''); setForm({ name: '', contact: '', subject: '', message: '' }); setTimeout(() => setSuccess(false), 3500) },
      () => setStatus('❌ Failed to send. Try again.')
    )
  }

  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="section-sub">Open for collaborations, projects, and opportunities.</p>
        </motion.div>

        <div className="contact-wrapper">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65, ease: [0.22,1,0.36,1] }}
            className="contact-info-col"
          >
            <h3>Say Hello 👋</h3>
            <p>Whether it's a project idea, collaboration, or just to connect — my inbox is always open.</p>

            {[
              { icon: '📧', label: 'Email',    val: 'preethi11922@gmail.com' },
              { icon: '📍', label: 'Location', val: 'Dindigul, Tamil Nadu, India' },
              { icon: '🎓', label: 'College',  val: 'Sri Eshwar College of Engineering' },
            ].map(d => (
              <div key={d.label} className="contact-detail-item">
                <div className="contact-detail-icon">{d.icon}</div>
                <div>
                  <div className="contact-detail-label">{d.label}</div>
                  <div className="contact-detail-val">{d.val}</div>
                </div>
              </div>
            ))}

            <div className="contact-socials">
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={i} href={s.link}
                  target={s.mailto ? '_self' : '_blank'} rel="noopener noreferrer"
                  whileHover={{ scale: 1.12, y: -3 }} transition={{ type: 'spring', stiffness: 300 }}
                >
                  <img src={s.img} alt={s.title} className="contact-social-ico" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65, ease: [0.22,1,0.36,1] }}
            className="contact-form"
          >
            {[
              { name: 'name',    label: 'Your Name',      placeholder: 'Preethika S',             type: 'text' },
              { name: 'contact', label: 'Email or Phone', placeholder: 'you@example.com',          type: 'text' },
              { name: 'subject', label: 'Subject',        placeholder: "What's this about?",       type: 'text' },
            ].map(f => (
              <div key={f.name} className="form-group">
                <label className="form-label">{f.label}</label>
                <motion.input
                  type={f.type} name={f.name} placeholder={f.placeholder}
                  value={form[f.name]} onChange={handle} required
                  className="contact-input"
                  whileFocus={{ borderColor: 'rgba(139,92,246,0.6)' }}
                />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Message</label>
              <motion.textarea
                name="message" placeholder="Tell me about your project or idea..."
                value={form.message} onChange={handle} rows={5} required
                className="contact-input contact-textarea"
                whileFocus={{ borderColor: 'rgba(139,92,246,0.6)' }}
              />
            </div>
            <motion.button type="submit" className="contact-btn"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              Send Message →
            </motion.button>
            {status && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="contact-status">
                {status}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }} transition={{ type: 'spring', stiffness: 260 }}
            className="success-popup"
          >
            <div className="success-check">✅</div>
            <p>Message sent successfully!</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
