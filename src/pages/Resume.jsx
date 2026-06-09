import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section className="container" style={{ padding: "60px 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "40px 30px",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: 28, color: "#00b4ff", marginBottom: 12 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ color: "#aaa", marginBottom: 25 }}
        >
          A quick glance at my journey.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 20,
            background: "rgba(255,255,255,0.03)",
            padding: "24px 20px",
            borderRadius: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: 24, color: "#00b4ff", marginBottom: 4 }}>
              👩‍💻 PREETHIKA S
            </h3>
            <p style={{ fontSize: 15, color: "#ccc" }}>
              B.Tech AI &amp; Data Science | Sri Eshwar College of Engineering
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              📍 Dindigul, Tamil Nadu, India
            </p>
            <p style={{ margin: "4px 0", fontSize: 14, color: "#aaa" }}>
              ✉️ preethi11922@gmail.com
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              background: "linear-gradient(135deg, #00b4ff44, #0b0b0b)",
              borderRadius: 12,
              padding: "14px 20px",
              border: "1px solid rgba(255,255,255,0.1)",
              maxWidth: 560,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#00b4ff" }}>Professional Summary:</strong>
            <p style={{ marginTop: 6, color: "#ccc" }}>
              AI &amp; Data Science student passionate about Machine Learning, Data Analytics,
              and AI-driven applications. Experienced in building real-world projects using
              Python, Flask, Streamlit, MERN stack, and data visualization tools.
            </p>
          </motion.div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            marginTop: 40,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>🎓 Education</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <strong>B.Tech in Artificial Intelligence &amp; Data Science</strong> — Sri Eshwar College of Engineering, Coimbatore, 2024–2028
              <br />
              <span style={{ color: "#aaa" }}>CGPA: 8.4 (Pursuing)</span>
            </li>
          </ul>
        </motion.div>

        {/* Career Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{
            marginTop: 40,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            padding: "20px 24px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>🗂️ Experience &amp; Activities</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li><strong>Treasurer</strong> — Sri Eshwar Toastmasters Club (Jan 2026 – Jun 2026)<br /><span style={{ color: "#aaa" }}>Managed club operations and finance</span></li>
            <li style={{ marginTop: 8 }}><strong>Hackathon Finalist (Round 1)</strong> — Caterpillar Hackathon (2026)<br /><span style={{ color: "#aaa" }}>Selected in first round of competitive hackathon</span></li>
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>💼 Projects</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>1️⃣ AI Smart Water Monitoring System (Python, Flask, React)</li>
            <li>2️⃣ Farmer Marketplace — Full-Stack MERN Platform</li>
            <li>3️⃣ HomeHaven — E-Commerce Web App</li>
            <li>4️⃣ AI Customer Feedback Analyzer (FastAPI, HuggingFace)</li>
            <li>5️⃣ SafeRoadAI — Accident Hotspot Predictor</li>
            <li>6️⃣ AI Exam Analyzer — Adaptive Exam System</li>
            <li>7️⃣ CivicWatch — Civic Issue Reporting Platform</li>
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{ marginTop: 40 }}
        >
          <h4 style={{ fontSize: 20, color: "#00b4ff", marginBottom: 12 }}>⚙️ Skills</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[
              "Python", "C", "C++", "Java", "SQL",
              "Machine Learning", "Data Analysis",
              "Flask", "Streamlit", "React", "Node.js",
              "MongoDB", "Power BI", "Tableau",
              "Git", "GitHub", "VS Code",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0,180,255,0.3)" }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "6px 12px",
                  borderRadius: 8,
                  fontSize: 13,
                  color: "#ccc",
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{ display: "flex", justifyContent: "center", gap: 30, marginTop: 40 }}
        >
          {[
            { name: "💻 GitHub", link: "https://github.com/Preethika092007" },
            { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/preethika-s-3b10a3324/" },
            { name: "📧 Email", link: "mailto:preethi11922@gmail.com" },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: "#00b4ff" }}
              style={{ color: "#ccc", textDecoration: "none", fontSize: 15, fontWeight: 500 }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
