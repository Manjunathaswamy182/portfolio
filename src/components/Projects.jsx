import React, { useState } from 'react'
import { projects } from '../data/portfolio.js'
import './Projects.css'

function ProjectCard({ project, featured }) {
  return (
    <div className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      {featured && <span className="project-card__badge">Featured</span>}

      <div className="project-card__header">
        <div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__subtitle">{project.subtitle}</p>
        </div>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link"
            aria-label={`View ${project.title} on GitHub`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
          </a>
        )}
      </div>

      <p className="project-card__desc">{project.description}</p>

      <ul className="project-card__highlights">
        {project.highlights.map((h, i) => (
          <li key={i} className="project-card__highlight">
            <span className="project-card__bullet" />
            {h}
          </li>
        ))}
      </ul>

      <div className="project-card__stack">
        {project.stack.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="section-label">03 — Projects</p>
        <h2 className="section-title">What I've Built</h2>
        <div className="section-divider" />

        <div className="projects__featured">
          {featured.map((p) => <ProjectCard key={p.id} project={p} featured />)}
        </div>

        <div className="projects__others">
          {others.map((p) => <ProjectCard key={p.id} project={p} featured={false} />)}
        </div>
      </div>
    </section>
  )
}
