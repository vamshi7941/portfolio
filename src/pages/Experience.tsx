import { motion } from "motion/react";
import { Award, GraduationCap, Languages, Heart } from "lucide-react";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Career / Education
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            My <em>Journey</em>
          </motion.h1>
          <p>
            Building enterprise products, growing through engineering
            challenges, and earning recognition along the way.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container experience-layout">
          <div>
            <div className="experience-title">
              <span>Experience</span>
              <h2>Where I've worked</h2>
            </div>
            <div className="timeline">
              {experience.map((item, index) => (
                <motion.article
                  className="timeline-item"
                  key={item.company}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <div>
                        <span>{item.period}</span>
                        <h3>{item.company}</h3>
                        <p>{item.role}</p>
                      </div>
                      <b>0{index + 1}</b>
                    </div>
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
          <aside className="experience-sidebar">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="side-icon">
                <GraduationCap />
              </div>
              <span>Education</span>
              <h3>B.Tech in Computer Science and Engineering</h3>
              <p>Vellore Institute of Technology, Amaravati</p>
              <div className="education-meta">
                <b>2024</b>
                <strong>
                  CGPA <em>9.08/10</em>
                </strong>
              </div>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="side-icon">
                <Award />
              </div>
              <span>Achievements</span>
              <h3>Extra Mile Awards</h3>
              <p>Consecutive recognition for exceptional contribution.</p>
              <div className="award-pills">
                <b>Q1 2025</b>
                <b>Q2 2025</b>
              </div>
            </motion.article>
          </aside>
        </div>
      </section>

      <section className="section details-section">
        <div className="container details-grid">
          <motion.div
            className="detail-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3>Certifications</h3>
            <ul>
              {[
                "Claude Certified Associate — Foundations",
                "Claude Certified Developer — Professional",
                "L1 — AI Augmented SDLC & STLC",
                "L3 — AI Native Architecture",
                "MERN Full Stack Internship Program — Ethnus",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            className="detail-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3>
              <Heart size={18} />
              Beyond work
            </h3>
            <div className="pill-list">
              {[
                "Technical Blogging",
                "Open Source Contribution",
                "Competitive Coding",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <h3 className="language-heading">
              <Languages size={18} />
              Languages
            </h3>
            <div className="language-list">
              <b>English</b>
              <b>Hindi</b>
              <b>Telugu</b>
              <b>Kannada</b>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
