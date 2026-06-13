import React from 'react'
import { skills } from '../data/portfolio.js'
import './Skills.css'

const SKILL_GROUPS = [
  { label: 'Languages',   items: skills.languages,  icon: '{}' },
  { label: 'Frontend',    items: skills.frontend,   icon: '</>' },
  { label: 'Backend',     items: skills.backend,    icon: '⚙' },
  { label: 'Database',    items: skills.database,   icon: '🗄' },
  { label: 'Tools',       items: skills.tools,      icon: '🔧' },
  { label: 'Concepts',    items: skills.concepts,   icon: '💡' },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="section-label">02 — Skills</p>
        <h2 className="section-title">Tech Stack</h2>
        <div className="section-divider" />

        <div className="skills__grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skills__card">
              <div className="skills__card-header">
                <span className="skills__card-icon">{group.icon}</span>
                <h3 className="skills__card-label">{group.label}</h3>
              </div>
              <div className="skills__tags">
                {group.items.map((item) => (
                  <span key={item} className="skills__tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
