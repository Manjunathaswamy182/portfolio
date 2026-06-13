# Manjunathaswamy B — Portfolio

A responsive personal portfolio built with **React.js + Vite**, mobile-first.

## Tech Stack
- **React 18** — component architecture
- **Vite** — fast dev server & build tool
- **Plain CSS** — co-located per component, CSS custom properties for theming
- **Google Fonts** — Syne (display), Space Grotesk (body), JetBrains Mono (code)

## Folder Structure
```
portfolio/
├── index.html              # Vite entry
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx            # ReactDOM root
    ├── App.jsx             # Layout shell
    ├── data/
    │   └── portfolio.js    # All content — edit here
    ├── styles/
    │   └── global.css      # Design tokens + resets + utilities
    └── components/
        ├── Navbar.jsx / .css
        ├── Hero.jsx / .css
        ├── About.jsx / .css
        ├── Skills.jsx / .css
        ├── Projects.jsx / .css
        ├── Experience.jsx / .css
        ├── Contact.jsx / .css
        └── Footer.jsx / .css
```

## Getting Started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ folder for deployment
```

## Customisation
All personal data lives in `src/data/portfolio.js`.
Edit that one file to update name, links, projects, experience, etc.
