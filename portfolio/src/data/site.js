export const site = {
  name: 'Ogbaji Lawrence',
  shortName: 'Ogbaji L',
  role: 'Software Developer',
  email: 'lawrenceogbaji01@gmail.com', // Add a public contact email before launch.
  github: 'https://github.com/Lawziz',
  linkedin: 'https://www.linkedin.com/in/ogbaji-lawrence', // Add your real LinkedIn profile URL.
  whatsapp: 'https://wa.me/2347068924815',
  resumeUrl: '/resume.pdf', // Add /resume.pdf after placing your PDF in public/.
  location: 'Nigeria',
  availability: 'Open to meaningful opportunities',
}

export const projects = [
  {
    number: '01',
    title: 'Job Tracker',
    category: 'Web application',
    description: 'A focused application for organising job-search activity and keeping applications visible in one place.',
    detail: 'A portfolio project demonstrating practical product thinking and full-stack development.',
    stack: ['Python', 'Flask', 'Web'],
    repo: 'https://github.com/Lawziz/job_tracker',
    demo: '',
    visual: 'jobs',
    featured: true,
  },
  {
    number: '02',
    title: 'Flask Library Manager',
    category: 'Backend application',
    description: 'A library-management project built around the core workflows of managing and organising library records.',
    detail: 'A practical backend project with a focus on application structure and data management.',
    stack: ['Python', 'Flask', 'PostgreSQL'],
    repo: 'https://github.com/Lawziz/flask-library-manager',
    demo: '',
    visual: 'library',
    featured: true,
  },
  {
    number: '03',
    title: 'Hospitality Operations Platform',
    category: 'Product concept',
    description: 'A hotel operations concept focused on smoother restaurant orders, kitchen status updates, room charging, and event bookings.',
    detail: 'Shaped by first-hand hospitality operations experience. This is an evolving product concept, not a claim of a deployed commercial system.',
    stack: ['React', 'Python', 'PostgreSQL'],
    repo: '',
    demo: '',
    visual: 'hospitality',
    featured: true,
  },
  {
    number: '04',
    title: 'React Task & Expense Apps',
    category: 'Frontend projects',
    description: 'Small React applications exploring reusable components, state management, task workflows, and expense tracking.',
    detail: 'Selected frontend practice projects built to strengthen component design and application state handling.',
    stack: ['React', 'JavaScript', 'CSS'],
    repo: '',
    demo: '',
    visual: 'react',
    featured: false,
  },
  {
    number: '05',
    title: 'Flask Text-to-Speech',
    category: 'Backend experiment',
    description: 'A Flask application experiment for working with text-to-speech, voice selection, and generated audio.',
    detail: 'A learning project exploring API routes and Python audio tooling.',
    stack: ['Python', 'Flask', 'REST API'],
    repo: '',
    demo: '',
    visual: 'audio',
    featured: false,
  },
]

export const skillGroups = [
  { title: 'Frontend', note: 'Interfaces & experience', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive UI'] },
  { title: 'Backend', note: 'Application logic', skills: ['Python', 'Flask', 'REST APIs'] },
  { title: 'Data & AI', note: 'Working with data', skills: ['NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning'] },
  { title: 'Tools & workflow', note: 'Building & shipping', skills: ['Git', 'GitHub', 'VS Code', 'PostgreSQL'] },
]

export const experience = [
  {
    period: 'Professional background',
    title: 'Hospitality operations',
    organisation: 'Hotels and lounges · Lagos, Nigeria',
    description: 'Worked across waiter, supervisory and managerial  responsibilities. This experience informs an interest in building software that addresses real operational friction, especially in hospitality.',
  },
  {
    period: 'Technical development',
    title: 'Independent software projects',
    organisation: 'Personal projects',
    description: 'Building projects with Python, Flask, React, and PostgreSQL while developing stronger foundations in software engineering and machine learning.',
  },
]

export const education = [
  {
    qualification: 'Physics / Industrial Physics',
    institution: 'Undergraduate background',
    detail: 'Undergraduate research on the optical properties of spray-pyrolysis-deposited cobalt-doped zinc oxide semiconductor thin films.',
  },
  {
    qualification: 'AI in Medicine and Health',
    institution: 'University of Bristol',
    detail: 'Received an offer of unconditional admission to pursue postgraduate study focused on artificial intelligence applications in medicine and healthcare.',
  },
]

export const certifications = [
   {
    qualification: 'Cyber Threat Management',
    institution: 'Cisco',
    detail: 'Completed Cisco\'s student level Cyber Threat Management course, covering compliance frameworks, network vulnerability assessments, risk management plannning, incident response, and internal and external security incident forensic investigations.',
    certificateUrl: '/cyber-threat.pdf',
  },

  {
    qualification: 'Introduction to Cyber Security',
    institution: 'Cisco',
    detail: 'Completed Cisco Network Academy\'s student level Introduction to CyberSecurity course, gaining foundational knowledge of online safety, common cyber threats, vulnerabilities, and practical methods for protecting personal and organizational data and digital operations.',
    certificateUrl: '/intro-cyber-security.pdf',
  },

  {
    qualification: 'Data Analytics',
    institution: 'SKill2Scale',
    detail: 'An Intensive hand-on training in end-to-end data analysis, with applied technical skills in Excel, SQL, Python, and Power BI/Tableau across real-world datasets and capstone projects to deliver actionable business recommendations.',
    certificateUrl: '/intro-data-analytics.pdf',
  },
]