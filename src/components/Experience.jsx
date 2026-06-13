import React from 'react'
import { experience } from '../data/portfolio.js'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <p className="section-label">04 — Experience</p>
        <h2 className="section-title">Work History</h2>
        <div className="section-divider" />

        <div className="timeline">
          {experience.map((job, idx) => (
            <div key={idx} className="timeline__item">
              <div className="timeline__marker">
                <div className="timeline__dot" />
                {idx < experience.length - 1 && <div className="timeline__line" />}
              </div>

              <div className="timeline__content">
                <div className="timeline__header">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">
                      {job.company}
                      <span className="timeline__location"> · {job.location}</span>
                    </p>
                  </div>
                  <div className="timeline__period-wrap">
                    <span className="timeline__period">{job.period}</span>
                    <span className="timeline__duration">{job.duration}</span>
                  </div>
                </div>

                <ul className="timeline__points">
                  {job.points.map((point, i) => (
                    <li key={i} className="timeline__point">
                      <span className="timeline__point-arrow">→</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
