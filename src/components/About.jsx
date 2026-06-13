import React from 'react'
import { personal, education, certifications, strengths } from '../data/portfolio.js'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <p className="section-label">01 — About</p>
        <h2 className="section-title">Who I Am</h2>
        <div className="section-divider" />

        <div className="about__grid">
          <div className="about__bio">
            <p className="about__para">
              I'm a <strong>Java Full-Stack Developer</strong> and M.Voc graduate in Software Development from
              JSS College of Arts, Commerce & Science, Mysore. I enjoy crafting end-to-end web applications
              that pair clean backend logic with responsive, user-friendly frontends.
            </p>
            <p className="about__para">
              My core stack spans <strong>Spring Boot</strong>, <strong>React.js</strong>, and <strong>MySQL</strong>,
              and I've applied it in real-world projects including a production-style e-commerce platform with
              JWT auth and Razorpay payment integration.
            </p>
            <p className="about__para">
              I'm actively seeking opportunities as a Software Developer, Java Developer, Full-Stack Developer,
              or Backend Developer.
            </p>

            <div className="about__strengths">
              {strengths.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>

            <div className="about__contact-row">
              <a href={`mailto:${personal.email}`} className="about__contact-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                {personal.email}
              </a>
              <a href={`tel:${personal.phone}`} className="about__contact-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                {personal.phone}
              </a>
            </div>
          </div>

          <div className="about__sidebar">
            {/* Education */}
            <div className="about__card">
              <h3 className="about__card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.degree} className="about__edu-item">
                  <p className="about__edu-degree">{edu.degree}</p>
                  <p className="about__edu-field">{edu.field}</p>
                  <p className="about__edu-meta">{edu.institution}</p>
                  <p className="about__edu-period">{edu.period}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="about__card">
              <h3 className="about__card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                Certifications
              </h3>
              {certifications.map((cert) => (
                <div key={cert.title} className="about__cert-item">
                  <p className="about__cert-title">{cert.title}</p>
                  <p className="about__cert-issuer">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
