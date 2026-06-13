import React from 'react'
import { personal } from '../data/portfolio.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#hero" className="footer__logo">
          <span className="footer__bracket">&lt;</span>MJ<span className="footer__bracket">/&gt;</span>
        </a>
        <p className="footer__copy">
          © {year} Manjunathaswamy B · Built with React.js
        </p>
        <div className="footer__links">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="footer__link">GitHub</a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="footer__link">LinkedIn</a>
          <a href={`mailto:${personal.email}`} className="footer__link">Email</a>
        </div>
      </div>
    </footer>
  )
}
