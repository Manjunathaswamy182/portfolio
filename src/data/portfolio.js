// src/data/portfolio.js
// Single source of truth for all portfolio content

export const personal = {
  name: "Manjunathaswamy",
  title: "Java Full-Stack Developer",
  tagline: "Building end-to-end web apps with clean backend architecture and responsive frontends.",
  location: "Mysore, Karnataka, India",
  email: "manjunathaswamysjlr@gmail.com",
  phone: "+91 73380 25182",
  linkedin: "https://linkedin.com/in/manjunathaswamy182",
  github: "https://github.com/manjunathaswamy182",
  resume: "/resume.pdf",
  availableFor: [
    "Software Developer",
    "Java Developer",
    "Full-Stack Developer",
    "Backend Developer",
  ],
}

export const skills = {
  languages: ["Java", "JavaScript"],
  frontend: ["HTML5", "CSS3", "Bootstrap", "React.js"],
  backend: ["Spring Boot", "Spring Data JPA", "Hibernate", "JDBC", "Servlets"],
  database: ["MySQL", "SQL"],
  tools: ["Git", "GitHub", "Postman", "Maven", "VS Code", "Eclipse"],
  concepts: [
    "OOP",
    "REST APIs",
    "JWT Authentication",
    "MVC Architecture",
    "RBAC",
    "Exception Handling",
    "Git Version Control",
  ],
}

export const projects = [
  {
    id: "sales-savvy",
    title: "Sales Savvy",
    subtitle: "Modular E-Commerce Platform",
    description:
      "A production-style full-stack e-commerce application with Authentication, Product, Cart, Order, and Payment modules. Implements JWT-based auth, RBAC, and Razorpay payment gateway.",
    highlights: [
      "JWT-based authentication & role-based access control (RBAC)",
      "RESTful APIs with Spring Boot, Spring Data JPA & Hibernate",
      "Razorpay payment gateway integration",
      "MySQL database design with Postman API testing",
    ],
    stack: ["Java", "Spring Boot", "React.js", "MySQL", "JWT", "Razorpay"],
    github: "https://github.com/manjunathaswamy182/sales-savvy",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    subtitle: "Responsive React Website",
    description:
      "A fully responsive portfolio website built with React.js using mobile-first design principles, showcasing projects, skills, and contact details.",
    highlights: [
      "Mobile-first responsive design",
      "Clean component architecture in React.js",
      "Optimized for performance and accessibility",
    ],
    stack: ["React.js", "HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/manjunathaswamy182/portfolio",
    featured: false,
  },
  {
    id: "blood-bank",
    title: "Blood Bank Management",
    subtitle: "Donor & Receiver System",
    description:
      "A blood donor and receiver management system with complete CRUD operations and blood group matching logic.",
    highlights: [
      "Complete donor/receiver CRUD operations",
      "Blood group matching algorithm",
      "MySQL-backed persistent storage",
    ],
    stack: ["Java", "MySQL"],
    github: null,
    featured: false,
  },
]

export const experience = [
  {
    role: "Software Development Intern",
    company: "KodNest Technologies",
    location: "Bengaluru, Karnataka",
    period: "Aug 2025 – Apr 2026",
    duration: "9 months",
    points: [
      "Built and maintained software components using Java, MySQL, HTML, CSS, and JavaScript.",
      "Applied SDLC methodologies and manual testing techniques to improve software quality.",
      "Participated in debugging, testing, and database integration activities.",
      "Collaborated with development teams to deliver project requirements.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Microtree Tech Solutions",
    location: "Mysore, Karnataka",
    period: "Nov 2024 – Jan 2025",
    duration: "3 months",
    points: [
      "Developed responsive web pages using HTML5, CSS3, JavaScript, and Bootstrap.",
      "Implemented mobile-first design principles for cross-device compatibility.",
      "Integrated Git version control and managed repositories on GitHub.",
    ],
  },
]

export const education = [
  {
    degree: "Master of Vocation (M.Voc)",
    field: "Software Development",
    institution: "JSS College of Arts, Commerce and Science",
    location: "Mysore, Karnataka",
    period: "2023 – 2025",
  },
]

export const certifications = [
  {
    title: "Java Full-Stack Development",
    issuer: "KodNest Technologies, Bengaluru",
  },
  {
    title: "Certified Front-End Web Developer",
    issuer: "Great Learning",
  },
]

export const strengths = [
  "Problem-Solving",
  "Quick Learner",
  "Team Collaboration",
  "Analytical Thinking",
]
