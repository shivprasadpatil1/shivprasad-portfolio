/*
  All portfolio content lives here — edit this file to update the site.
  Every fact below is verified; do not add claims that are not true yet.
*/

export interface Profile {
  name: string
  fullName: string
  role: string
  roleLine: string
  location: string
  email: string
  github: string
  linkedin: string
  resume: string
  availability: string
  headline: string
  supporting: string
}

export interface NavLink {
  id: string
  label: string
}

export interface SkillGroup {
  title: string
  note: string
  skills: string[]
}

export type ProjectPreviewKind = 'staynest' | 'quickcompare' | 'accuknox'

export interface Project {
  id: string
  index: string
  name: string
  tagline: string
  featured: boolean
  description: string
  features: string[]
  contribution: string
  tech: string[]
  live: string
  github: string
  preview: ProjectPreviewKind
  previewLabel: string
}

export interface AlsoBuilt {
  name: string
  tagline: string
  description: string
  tech: string[]
  github: string
}

export interface Experience {
  role: string
  company: string
  duration: string
  points: string[]
}

export interface Education {
  degree: string
  school: string
  detail: string
}

export interface Service {
  title: string
  text: string
}

export interface WhyPoint {
  title: string
  text: string
}

export const profile: Profile = {
  name: 'Shivprasad Patil',
  fullName: 'Shivprasad Mahadev Patil',
  role: 'MERN Stack Developer',
  roleLine: 'MERN Stack Developer | Full Stack Web Developer',
  location: 'Pune, Maharashtra',
  email: 'shivprasadpatil398@gmail.com',
  github: 'https://github.com/shivprasadpatil1',
  linkedin: 'https://www.linkedin.com/in/shivprasadpatil-mern-stack-devloper/',
  resume: '/Shivprasad-Patil-MERN-Resume.pdf',
  availability: 'Available for full-time roles & freelance projects',
  headline: 'Building Modern Web Applications That Solve Real Problems.',
  supporting:
    'I develop responsive, user-friendly web applications using React, Node.js, Express.js, and MongoDB, with a focus on clean code and practical solutions.',
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    note: 'Interfaces people can use without thinking twice.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Bootstrap',
      'Redux Toolkit',
    ],
  },
  {
    title: 'Backend',
    note: 'APIs, authentication and business logic.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'bcrypt'],
  },
  {
    title: 'Database',
    note: 'Data modelling that stays easy to query and maintain.',
    skills: ['MongoDB', 'Mongoose', 'PostgreSQL'],
  },
  {
    title: 'Tools',
    note: 'Everyday workflow, version control and API testing.',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'Axios'],
  },
]

export const projects: Project[] = [
  {
    id: 'staynest',
    index: '01',
    name: 'StayNest',
    tagline: 'PG / Hostel Management System',
    featured: true,
    description:
      'Running a PG on registers and spreadsheets means rent, beds and complaints get lost. StayNest brings the whole operation into one dashboard — owners, managers and tenants each see only what their role allows, enforced on the backend, not just hidden in the UI.',
    features: [
      'Multi-property setup with rooms, beds and live occupancy',
      'Tenant move-in, bed transfer and move-out with settlement',
      'Rent billing with pro-rata first month, grace period, late fee, partial payments and balance carry-forward',
      'PDF payment receipts, expenses & profit view, complaints, notices and reminders',
      'Reports and an audit log so every change can be traced',
    ],
    contribution:
      'Designed and built the full stack — frontend and backend — and tested the billing and bed-assignment logic carefully, including edge cases like two tenants being added to the same vacant bed.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    live: 'https://staynest-pg-ten.vercel.app/',
    github: 'https://github.com/shivprasadpatil1/staynest-pg',
    preview: 'staynest',
    previewLabel: 'Illustrated preview of the StayNest dashboard with bed occupancy and rent billing',
  },
  {
    id: 'quickcompare',
    index: '02',
    name: 'QuickCompare',
    tagline: 'Quick-Commerce Price Comparison & Marketplace',
    featured: true,
    description:
      'The same product costs different amounts on Blinkit and Zepto, and checking both apps item by item is slow. QuickCompare puts prices side by side so users can search, compare and pick the cheaper option in seconds — with a small multi-vendor marketplace built around it.',
    features: [
      'Side-by-side Blinkit vs Zepto price comparison with product search',
      'Customer, vendor and admin roles with server-side role checks',
      'Cart, checkout flow and vendor-wise order handling',
      '10% commission logic on vendor orders',
      'JWT authentication, bcrypt password hashing and login rate limiting',
      'PostgreSQL database with 9 tables behind 23 REST APIs',
    ],
    contribution:
      'Built the frontend, the API layer and the database design end to end, with security checks — role verification, rate limiting, hashed passwords — handled on the server.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'REST APIs', 'PostgreSQL', 'JWT'],
    live: 'https://quick-commerce-price-comparison-sand.vercel.app/',
    github: 'https://github.com/shivprasadpatil1/quick-commerce-price-comparison',
    preview: 'quickcompare',
    previewLabel: 'Illustrated preview of QuickCompare showing Blinkit and Zepto prices side by side',
  },
  {
    id: 'accuknox',
    index: '03',
    name: 'AccuKnox CNAPP Dashboard',
    tagline: 'JSON-Driven Cloud Security Dashboard',
    featured: true,
    description:
      'A cloud security dashboard built entirely from JSON data — categories, widgets and charts render from a data file instead of hard-coded markup, so the layout can change without rewriting components. Built with sample JSON data.',
    features: [
      'CSPM, CWPP, Registry Scan / Image and Ticket categories',
      'Donut charts and severity visuals for scan results',
      'Add custom widgets, show or hide them instantly with checkboxes, and remove them',
      'Search across widgets and reset back to the default layout',
      'Layout persists across reloads with localStorage',
    ],
    contribution:
      'Built, tested on laptop and mobile — fixing widget deletion, instant show/hide and the mobile layout after real testing — and deployed it.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Chart.js'],
    live: 'https://accuknox-cnapp-dashboard-seven.vercel.app/',
    github: 'https://github.com/shivprasadpatil1/accuknox-cnapp-dashboard',
    preview: 'accuknox',
    previewLabel: 'Illustrated preview of the AccuKnox CNAPP dashboard with severity donut charts',
  },
]

export const alsoBuilt: AlsoBuilt = {
  name: 'CodeWonders',
  tagline: 'Internship project',
  description:
    'Converted Figma designs into responsive React screens and built registration forms with Node.js, Express.js and MongoDB APIs during my internship.',
  tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  github: 'https://github.com/shivprasadpatil1/CodeWonders',
}

export const experience: Experience = {
  role: 'MERN Stack Developer Intern',
  company: 'Ishwarya BI Technologies Pvt. Ltd',
  duration: '5 Aug 2024 – 15 Jul 2025 · 11 months',
  points: [
    'Built 5+ responsive web modules with React.js and Next.js as reusable, component-based UI.',
    'Worked on both sides of the stack — frontend screens and Node.js / Express.js backend APIs.',
    'Integrated REST APIs for full CRUD operations with MongoDB, including forms and validation.',
    'Debugged and resolved development issues, and collaborated with the team using Git and GitHub.',
  ],
}

export const education: Education[] = [
  {
    degree: 'MCA',
    school: 'Dr. D. Y. Patil Agriculture and Technical College, Talsande',
    detail: '2023 – 2025 · CGPA 7.63',
  },
  {
    degree: 'BCS',
    school: 'The New College, Kolhapur (Shivaji University)',
    detail: '2020 – 2023 · CGPA 8.25',
  },
]

export const services: Service[] = [
  {
    title: 'Frontend Development',
    text: 'React and Next.js interfaces that are responsive, accessible and easy to maintain.',
  },
  {
    title: 'Backend Development',
    text: 'Node.js and Express.js services with clear structure and practical error handling.',
  },
  {
    title: 'REST API Development',
    text: 'Clean, predictable APIs that frontend screens can consume without workarounds.',
  },
  {
    title: 'Database Integration',
    text: 'MongoDB and PostgreSQL schemas designed around how the data is actually queried.',
  },
  {
    title: 'Authentication & Authorization',
    text: 'JWT-based login with role checks enforced on the server, not just in the UI.',
  },
  {
    title: 'Responsive Web Design',
    text: 'Layouts tested from small phones to large desktops — no squeezed desktop pages.',
  },
  {
    title: 'Dashboard Development',
    text: 'Admin panels and dashboards that turn raw data into decisions at a glance.',
  },
  {
    title: 'Full Stack Web Applications',
    text: 'Complete products, from database design to a deployed, working website.',
  },
]

export const whyWorkWithMe: WhyPoint[] = [
  {
    title: 'Practical MERN knowledge',
    text: 'I have built and deployed complete applications, not just followed tutorials.',
  },
  {
    title: 'Component-based development',
    text: 'Reusable components keep screens consistent and future changes cheaper.',
  },
  {
    title: 'Responsive by default',
    text: 'Every layout is checked on mobile sizes first, not fixed afterwards.',
  },
  {
    title: 'Real API integration experience',
    text: 'Frontend, backend and database connected end to end, with auth and validation.',
  },
  {
    title: 'Problem-solving approach',
    text: 'I break a feature into data, rules and edge cases before writing code.',
  },
  {
    title: 'Clean, maintainable code',
    text: 'Readable structure another developer can pick up without a handover call.',
  },
  {
    title: 'Always learning',
    text: 'I keep improving my skills and I am honest about what I know and what I am still learning.',
  },
]
