export const personalInfo = {
  name: 'Navneet Sinha',
  tagline: 'Backend Development & AI Integration',
  subheading: 'Java • Spring Boot • Spring AI • REST APIs • Databases',
  bio: 'B.Tech student in Computer Science and Engineering, specializing in Java, Backend Development, and AI Integration, with hands-on experience in Spring Boot, Spring AI, REST APIs, AI/LLM Integration, Data Structures and Algorithms, OOP, DBMS, Computer Networks.',
  email: 'nvsinha114@gmail.com',
  phone: '6362154932',
  location: 'Ghaziabad, India / Dhanbad, India',
  status: 'Open to Opportunities',
  statusDescription: 'B.Tech CSE • Backend Development & AI Integration',
  social: {
    github: 'https://github.com/nvsinha114-svg',
    linkedin: 'https://www.linkedin.com/in/nvsinha114/',
    leetcode: 'https://leetcode.com/u/Nvsinha/',
    email: 'mailto:nvsinha114@gmail.com',
    phone: 'tel:+916362154932',
    portfolio: 'https://portfolio-mu-black-tdijl3sf92.vercel.app/'
  },
  stats: [
    { label: 'DSA Problems Solved', value: '350+', highlight: 'LeetCode, HackerRank & TUF' },
    { label: 'Production Systems', value: '2', highlight: 'AI-Integrated Systems' },
    { label: 'Internship Experience', value: '2026', highlight: 'TechPotli CRM Backend' },
    { label: 'Competitive Rank', value: '6000', highlight: 'COMEDK / 300,000+ Candidates' }
  ]
};

export const engineeringFocus = [
  {
    title: 'Java Backend Systems',
    desc: 'Designing clean layered architectures, resilient services, and scalable RESTful APIs with Java and Spring Boot.',
    icon: 'Server'
  },
  {
    title: 'Spring Security & JWT',
    desc: 'Implementing stateless JWT authentication, secure filter chains, and granular authorization controls.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Relational & NoSQL Databases',
    desc: 'Designing schemas, query operations, and data management with MySQL, PostgreSQL, and MongoDB.',
    icon: 'Database'
  },
  {
    title: 'AI & LLM Integration',
    desc: 'Integrating Spring AI, OpenAI API, and Google Gemini AI into backend systems for structured data processing and intelligence.',
    icon: 'Cpu'
  },
  {
    title: 'REST APIs & Cloud Deployment',
    desc: 'Developing robust REST APIs with validation and deploying cloud services with Railway, Render, and Vercel.',
    icon: 'Layers'
  },
  {
    title: 'Algorithmic Problem Solving',
    desc: '350+ DSA problems solved across LeetCode, HackerRank, and TakeUForward with strong foundations in algorithms and data structures.',
    icon: 'Code2'
  }
];

export const experienceData = [
  {
    role: 'Software Engineer Intern',
    company: 'TechPotli',
    period: '2026',
    type: 'Internship',
    location: 'Remote',
    description: 'Contributed to TechPotli CRM backend development using Java, Spring Boot, PostgreSQL, Prisma, and REST APIs.',
    highlights: [
      'Contributed to TechPotli CRM backend development using Java, Spring Boot, PostgreSQL, Prisma, and REST APIs.',
      'Implemented attendance management with IP-based login validation and 2FA enforcement for secure employee access.',
      'Designed and integrated PostgreSQL database operations using Prisma for efficient data management.'
    ],
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Prisma', 'REST APIs']
  }
];

export const projectsData = [
  {
    id: 'smart-receipt',
    title: 'Smart Receipt – Receipt Scanner App',
    subtitle: 'OCR & Spring AI Expense Categorization Engine',
    featured: true,
    category: 'Backend & AI System',
    period: 'Live',
    liveUrl: null,
    githubUrl: 'https://github.com/nvsinha114-svg',
    summary: 'An OCR-based receipt processing backend using Spring Boot and MongoDB that parses receipt images, extracts structured financial data via Spring AI with OpenAI, and generates automated PDF audit reports.',
    tags: ['Java', 'Spring Boot', 'Spring AI', 'OpenAI', 'OCR', 'MongoDB', 'JWT', 'OTP', 'PDF Generation', 'Docker'],
    problem: 'Manual expense tracking and receipt data entry is tedious, error-prone, and inefficient for financial recordkeeping.',
    solution: 'Engineered an automated pipeline with multi-pass OCR extraction, Spring AI with OpenAI for structured data extraction, JWT/OTP security, and automated PDF report generation.',
    highlights: [
      'Engineered a multi-pass OCR processing pipeline with image preprocessing, auto-rotation, upscaling, and contrast enhancement for reliable receipt extraction.',
      'Integrated Spring AI with OpenAI for financial document understanding, receipt parsing, expense categorization, and structured data extraction.',
      'Implemented JWT authentication and OTP-based email verification with BCrypt hashing, expiry, attempt limits, and resend rate limiting.',
      'Developed automated PDF report generation and validated core workflows with 55 automated tests achieving zero failures.'
    ],
    architecture: {
      client: 'Multi-part Image Upload API / Web Client',
      security: 'JWT Authentication & OTP-based Email Verification (BCrypt Hashing & Rate Limiting)',
      processing: 'Multi-Pass OCR Pipeline (Auto-rotation, Upscaling, Contrast) -> Spring AI with OpenAI',
      persistence: 'MongoDB NoSQL Document Store with indexing on receipt date and user ID',
      reporting: 'Automated PDF Report Generation validated with 55 automated tests'
    },
    keyDecisions: [
      'Multi-pass OCR processing pipeline with image preprocessing, auto-rotation, upscaling, and contrast enhancement for reliable receipt extraction.',
      'Integrated Spring AI with OpenAI for financial document understanding, receipt parsing, expense categorization, and structured data extraction.',
      'Implemented JWT authentication and OTP-based email verification with BCrypt hashing, expiry, attempt limits, and resend rate limiting.',
      'Developed automated PDF report generation and validated core workflows with 55 automated tests achieving zero failures.'
    ]
  },
  {
    id: 'real-estate-marketplace',
    title: 'Real Estate Marketplace Web Application',
    subtitle: 'Full-Stack Property Platform & Gemini AI Integration',
    featured: true,
    category: 'Full-Stack & Cloud System',
    period: 'Live',
    liveUrl: 'https://realestate-ten-psi.vercel.app/',
    githubUrl: 'https://github.com/nvsinha114-svg/realestate',
    summary: 'A full-stack Real Estate Marketplace using Spring Boot, React, MySQL, JWT, and Spring Security, delivering secure and scalable RESTful APIs with Google Gemini AI integration.',
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'Spring Security', 'JWT', 'Google Gemini AI', 'Vercel', 'Render'],
    problem: 'Traditional real estate platforms lack intelligent property analysis, automated description enrichment, and responsive search workflows.',
    solution: 'Built a full-stack platform with Spring Boot REST API and React frontend, integrating Google Gemini AI for automated descriptions, investment analysis, comparison, and document analysis.',
    highlights: [
      'Engineered a full-stack Real Estate Marketplace using Spring Boot, React, MySQL, JWT, and Spring Security, delivering secure and scalable RESTful APIs.',
      'Developed property listings, advanced search, filtering, sorting, pagination, and media uploads with secure JWT-based authentication and authorization.',
      'Engineered Gemini AI capabilities for automated property descriptions, investment analysis, property comparison, document analysis, and conversational AI assistance.',
      'Deployed the production application with React on Vercel and Spring Boot on Render, enabling reliable cloud-based access.'
    ],
    architecture: {
      frontend: 'React with responsive UI deployed on Vercel Edge',
      backend: 'Spring Boot RESTful APIs deployed on Render with cloud-based access',
      auth: 'Spring Security with secure JWT-based authentication and authorization',
      database: 'MySQL Relational Database with normalized tables, filtering, sorting, and pagination indices',
      aiEngine: 'Google Gemini AI for property descriptions, investment analysis, comparison, document analysis, and conversational AI'
    },
    keyDecisions: [
      'Engineered a full-stack Real Estate Marketplace using Spring Boot, React, MySQL, JWT, and Spring Security, delivering secure and scalable RESTful APIs.',
      'Developed property listings, advanced search, filtering, sorting, pagination, and media uploads with secure JWT-based authentication and authorization.',
      'Engineered Gemini AI capabilities for automated property descriptions, investment analysis, property comparison, document analysis, and conversational AI assistance.',
      'Deployed the production application with React on Vercel and Spring Boot on Render, enabling reliable cloud-based access.'
    ]
  }
];

export const skillsData = {
  languages: [
    { name: 'Java', level: 'Core Specialization', projects: ['Smart Receipt', 'Real Estate Marketplace', 'TechPotli CRM'] },
    { name: 'SQL', level: 'Advanced', projects: ['Real Estate Marketplace', 'MySQL / PostgreSQL'] },
    { name: 'C', level: 'Academic Foundations', projects: ['Data Structures & Algorithms'] }
  ],
  backend: [
    { name: 'Spring Boot', level: 'Core Specialization', projects: ['Smart Receipt', 'Real Estate Marketplace', 'TechPotli CRM'] },
    { name: 'Spring Security', level: 'Advanced', projects: ['Real Estate Marketplace', 'Smart Receipt'] },
    { name: 'REST APIs', level: 'Advanced', projects: ['TechPotli CRM', 'Real Estate Marketplace', 'Smart Receipt'] },
    { name: 'JWT', level: 'Advanced', projects: ['Real Estate Marketplace', 'Smart Receipt'] }
  ],
  ai: [
    { name: 'Spring AI', level: 'Advanced', projects: ['Smart Receipt'] },
    { name: 'OpenAI API', level: 'Proficient', projects: ['Smart Receipt'] },
    { name: 'Google Gemini AI', level: 'Proficient', projects: ['Real Estate Marketplace'] }
  ],
  databases: [
    { name: 'MongoDB', level: 'Production Grade', projects: ['Smart Receipt'] },
    { name: 'MySQL', level: 'Production Grade', projects: ['Real Estate Marketplace'] },
    { name: 'PostgreSQL', level: 'Production Grade', projects: ['TechPotli CRM'] }
  ],
  tools: [
    { name: 'Git', level: 'Proficient', projects: ['Version Control'] },
    { name: 'GitHub', level: 'Proficient', projects: ['Source Code Management'] },
    { name: 'Docker', level: 'Proficient', projects: ['Containerization'] }
  ],
  cloud: [
    { name: 'Railway', level: 'Proficient', projects: ['Cloud Backend Hosting'] },
    { name: 'MongoDB Atlas', level: 'Proficient', projects: ['Cloud Database Hosting'] }
  ]
};

export const dsaTopics = [
  { topic: 'Arrays & Two Pointers', description: 'Sliding window, prefix sums, sub-array calculations, interval merging' },
  { topic: 'Strings & Hashing', description: 'Pattern matching, frequency maps, anagrams, substring optimizations' },
  { topic: 'Linked Lists', description: 'Pointer manipulation, cycle detection (Floyd’s algorithm), list reversal' },
  { topic: 'Stacks & Queues', description: 'Monotonic stack, valid parentheses, expression evaluation, queue simulation' },
  { topic: 'Trees & Binary Search Trees', description: 'In-order/pre-order traversals, LCA, subtree validation, depth calculations' },
  { topic: 'Graphs & BFS / DFS', description: 'Connected components, topological sort, shortest path fundamentals' },
  { topic: 'Dynamic Programming', description: 'State transitions, memoization, tabulation, knapsack patterns' },
  { topic: 'Binary Search', description: 'Search in rotated arrays, boundary conditions, answer space optimization' },
  { topic: 'Heaps & Priority Queues', description: 'Top-K elements, min/max heap structuring, stream processing' }
];

export const educationData = [
  {
    institution: 'IMS Engineering College',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2023 – 2027',
    location: 'Ghaziabad, India',
    score: 'CGPA: 7.9',
    details: 'Specializing in Java, Backend Development, and AI Integration with coursework in Data Structures and Algorithms, OOP, DBMS, and Computer Networks.'
  },
  {
    institution: 'ISL Jharia',
    degree: 'Intermediate Education',
    period: '2020 – 2021',
    location: 'Dhanbad, India',
    score: '86%',
    details: 'Completed Intermediate Education curriculum with 86% marks.'
  }
];

export const achievementsData = [
  {
    title: 'Solved 350+ Data Structures and Algorithms problems across LeetCode, HackerRank, and TakeUForward.',
    category: 'Competitive Programming & DSA',
    desc: 'Demonstrated problem-solving proficiency across fundamental data structures, graph algorithms, and dynamic programming.',
    badge: '350+ Problems',
    link: 'https://leetcode.com/u/Nvsinha/'
  },
  {
    title: 'Secured a 6000 rank in COMEDK among 300,000+ candidates, reflecting strong competitive aptitude.',
    category: 'Competitive Entrance Examination',
    desc: 'Secured a 6000 rank in COMEDK among 300,000+ candidates, reflecting strong competitive aptitude.',
    badge: 'Rank 6000 / 300k+',
    link: null
  },
  {
    title: 'Advanced to the SSB Conference Stage, demonstrating strong leadership, communication, and problem-solving skills.',
    category: 'Leadership & Evaluation',
    desc: 'Advanced to the SSB Conference Stage, demonstrating strong leadership, communication, and problem-solving skills.',
    badge: 'SSB Conference',
    link: null
  }
];