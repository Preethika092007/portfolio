import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "3rem 3.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2
          style={{
            fontSize: "1.9rem",
            marginBottom: "1.2rem",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.85)", marginBottom: "1rem" }}>
          Hi, I'm <strong>Preethika S</strong> — a B.Tech{" "}
          <strong>Artificial Intelligence &amp; Data Science</strong> student at{" "}
          <strong>Sri Eshwar College of Engineering</strong>, passionate about
          Machine Learning, Data Analytics, and AI-driven applications.
        </p>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", marginBottom: "1rem" }}>
          I enjoy building real-world projects that solve meaningful problems and
          continuously improving my technical skills across{" "}
          <strong>AI, ML, and Full-Stack Development</strong>.
        </p>

        <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.7)" }}>
          1st-year B.Tech AI &amp; Data Science student with hands-on experience in ML projects.
          Proficient in Python, Flask, Streamlit, and data analysis tools. Seeking opportunities
          to apply skills and contribute to impactful AI solutions.
        </p>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3
            style={{
              fontSize: "1.6rem",
              marginBottom: "1.5rem",
              background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Education
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {/* Card 1 — Education */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4 style={{ color: "var(--accent)", marginBottom: "0.4rem", fontSize: "1.25rem" }}>
                  B.Tech in Artificial Intelligence and Data Science
                </h4>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>
                  <strong>Sri Eshwar College of Engineering</strong> — Coimbatore, Tamil Nadu
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>1st Year (Pursuing) | CGPA: 8.4</p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>2024 – 2028</p>
              </div>
            </motion.div>

            {/* Card 2 — Achievements */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4 style={{ color: "var(--accent)", marginBottom: "0.4rem", fontSize: "1.25rem" }}>
                  Achievements
                </h4>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>
                  <strong>Treasurer</strong> — Sri Eshwar Toastmasters Club (Jan–Jun 2026)
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  Shortlisted Round 1 — Caterpillar Hackathon (2026)
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>Active AI/ML project developer</p>
              </div>
            </motion.div>

            {/* Card 3 — What I Do */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4 style={{ color: "var(--accent)", marginBottom: "0.4rem", fontSize: "1.25rem" }}>
                  What I Do
                </h4>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>🤖 Machine Learning Development — Predictive models &amp; AI solutions</p>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>🌐 Full-Stack Development — Scalable web apps (MERN)</p>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>📊 Data Analysis — Python, SQL, Power BI, Tableau</p>
                <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "0.2rem" }}>🔗 AI Integration — APIs &amp; models into web apps</p>
                <p style={{ color: "rgba(255,255,255,0.85)" }}>📈 Dashboard Development — Interactive analytics dashboards</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
