export const meta = {
  name: 'Manjunathaswamy B',
  role: 'Java Full-Stack Developer',
  tagline: 'Building scalable web apps from Spring Boot APIs to React interfaces.',
  location: 'Mysore, Karnataka, India',
  email: 'manjunathaswamysjlr@gmail.com',
  phone: '+91 73380 25182',
  linkedin: 'https://linkedin.com/in/manjunathaswamy182',
  github: 'https://github.com/manjunathaswamy182',
};

export const skills = {
  Languages:  ['Java', 'JavaScript'],
  Frontend:   ['HTML5', 'CSS3', 'Bootstrap', 'React.js'],
  Backend:    ['Spring Boot', 'Spring Data JPA', 'Hibernate', 'JDBC', 'Servlets'],
  Database:   ['MySQL', 'SQL'],
  Tools:      ['Git', 'GitHub', 'Postman', 'Maven', 'VS Code', 'Eclipse'],
  Concepts:   ['OOP', 'REST APIs', 'JWT Authentication', 'MVC Architecture', 'RBAC', 'Exception Handling'],
};

export const projects = [
  {
    id: 1,
    title: 'Sales Savvy',
    subtitle: 'Modular E-Commerce Platform',
    description:
      'A production-style full-stack e-commerce app featuring JWT auth, RBAC, product/cart/order management, and Razorpay payment gateway integration.',
    tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'JWT', 'Razorpay'],
    github: 'https://github.com/manjunathaswamy182/sales-savvy',
    highlights: [
      'JWT-based authentication & role-based access control (RBAC)',
      'RESTful APIs with Spring Boot, Spring Data JPA & Hibernate',
      'Razorpay payment gateway integration',
      'MySQL schema design + Postman API testing',
    ],
    featured: true,
  },
  {
    id: 2,
    title: 'Personal Portfolio Website',
    subtitle: 'Responsive React Showcase',
    description:
      'A fully responsive, mobile-first portfolio site built with React.js showcasing projects, skills, and contact information.',
    tech: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/manjunathaswamy182/portfolio',
    highlights: [
      'Mobile-first responsive design',
      'Component-based React architecture',
      'Clean UI/UX with smooth navigation',
    ],
    featured: false,
  },
  {
    id: 3,
    title: 'Blood Bank Management System',
    subtitle: 'Donor & Receiver Platform',
    description:
      'A management system with complete donor/receiver CRUD operations and blood group matching logic.',
    tech: ['Java', 'MySQL'],
    github: 'https://github.com/manjunathaswamy182',
    highlights: [
      'Full CRUD for donors and receivers',
      'Blood group compatibility matching',
      'Clean database schema in MySQL',
    ],
    featured: false,
  },
];

export const experience = [
  {
    role: 'Software Development Intern',
    company: 'KodNest Technologies',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2025 – Apr 2026',
    points: [
      'Built and maintained software components using Java, MySQL, HTML, CSS, and JavaScript.',
      'Applied SDLC methodologies and manual testing to improve software quality.',
      'Participated in debugging, testing, and database integration activities.',
      'Collaborated with development teams to deliver project requirements.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Microtree Tech Solutions',
    location: 'Mysore, Karnataka',
    period: 'Nov 2024 – Jan 2025',
    points: [
      'Developed responsive web pages using HTML5, CSS3, JavaScript, and Bootstrap.',
      'Implemented mobile-first design for cross-device compatibility.',
      'Integrated Git version control and managed repositories on GitHub.',
    ],
  },
];

export const certifications = [
  { name: 'Java Full-Stack Development', issuer: 'KodNest Technologies, Bengaluru' },
  { name: 'Certified Front-End Web Developer', issuer: 'Great Learning' },
];

export const education = {
  degree: 'Master of Vocation (M.Voc) in Software Development',
  college: 'JSS College of Arts, Commerce and Science, Mysore',
  period: '2023 – 2025',
};
