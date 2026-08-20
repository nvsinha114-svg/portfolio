export const personalInfo = {
  name: 'Navneet Sinha',
  tagline: 'Backend & Full-Stack Engineer',
  subheading: 'Java • Spring Boot • Spring AI • REST APIs • Databases',
  bio: 'Engineering robust, scalable backend systems, microservices, and AI-integrated production architectures. Proficient in Java, Spring Boot, Spring Security, database schema modeling, and full-stack cloud deployments.',
  email: 'nvsinha114@gmail.com',
  phone: '+91 6362154932',
  location: 'Ghaziabad / Dhanbad, India (Open to Remote & Relocation)',
  status: 'Open to Opportunities',
  statusDescription: 'Actively seeking SDE / Backend Developer roles & internships',
social: {
  github: 'https://github.com/nvsinha114-svg',
  linkedin: 'https://www.linkedin.com/in/nvsinha114/',
  leetcode: 'https://leetcode.com/u/Nvsinha/',
  email: 'mailto:nvsinha114@gmail.com',
  phone: 'tel:+916362154932',
  portfolio: 'https://portfolio-mu-black-tdijl3sf92.vercel.app/'
},
  stats: [
    { label: 'DSA Problems Solved', value: '150+', highlight: 'LeetCode Problem Solving' },
    { label: 'Production Systems', value: '2+', highlight: 'AI-Integrated Web Apps' },
    { label: 'Internship Experience', value: '2026', highlight: 'TechPotli Backend' },
    { label: 'Competitive Rank', value: '6000', highlight: 'COMEDK Top Percentile' }
  ]
};

export const engineeringFocus = [
  {
    title: 'Backend Systems & Architecture',
    desc: 'Designing clean layered architectures, resilient microservices, and high-throughput RESTful APIs with Spring Boot and Java.',
    icon: 'Server'
  },
  {
    title: 'Secure Authentication & RBAC',
    desc: 'Implementing stateless JWT authentication, HTTP-only secure cookie pipelines, and granular Role-Based Access Control with Spring Security.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Database Design & Optimization',
    desc: 'Modeling normalized relational schemas in MySQL/PostgreSQL, managing NoSQL document stores in MongoDB, and optimizing index queries.',
    icon: 'Database'
  },
  {
    title: 'AI-Integrated Engineering',
    desc: 'Embedding Spring AI, OpenAI, and Google Gemini into backend workflows with prompt engineering, structured DTO responses, and deterministic fallbacks.',
    icon: 'Cpu'
  },
  {
    title: 'REST APIs & Service Layer',
    desc: 'Developing robust API contracts, request validation middleware, transactional integrity with Spring Data JPA, and comprehensive testing.',
    icon: 'Layers'
  },
  {
    title: 'Algorithmic Problem Solving',
    desc: '150+ DSA problems solved on LeetCode with strong intuition in space-time complexity, dynamic programming, trees, and graph algorithms.',
    icon: 'Code2'
  }
];

export const experienceData = [
  {
    role: 'Backend Development Intern',
    company: 'TechPotli',
    period: '2026',
    type: 'Internship',
    location: 'Remote',
    description: 'Worked on enterprise backend development, designing scalable REST APIs and integrating NoSQL database layers.',
    highlights: [
      'Developed robust backend services using Java, Spring Boot, and RESTful API design principles.',
      'Designed and integrated MongoDB database operations for storing, retrieving, and managing structured application data with high reliability.',
      'Developed and rigorously tested REST APIs for backend functionality, request validation, and efficient data communication.',
      'Collaborated on backend architecture, API contract testing using Postman, and dependency management via Maven.'
    ],
    techStack: ['Java', 'Spring Boot', 'REST APIs', 'MongoDB', 'Postman', 'Maven', 'Git']
  }
];

export const projectsData = [
  {
    id: 'smart-receipt',
    title: 'Smart Receipt – Receipt Scanner App',
    subtitle: 'OCR & Spring AI Expense Engine',
    featured: true,
    category: 'Backend & AI System',
    period: 'Production Project',
    liveUrl: null,
    githubUrl: 'https://github.com/nvsinha114-svg',
    summary: 'An OCR-based receipt processing backend using Spring Boot and MongoDB that parses receipt images, extracts structured financial data via Spring AI with OpenAI, and generates automated PDF audit reports.',
    tags: ['Java', 'Spring Boot', 'Spring AI', 'OpenAI API', 'OCR', 'MongoDB', 'Spring Security', 'JWT', 'PDF Generation', 'Docker'],
    problem: 'Manual expense tracking and receipt data entry is tedious, error-prone, and inefficient for finance teams and individual users.',
    solution: 'Engineered an automated pipeline that ingests receipt images, runs OCR text extraction, passes unstructured tokens to Spring AI for intelligent categorization and JSON structuring, and generates downloadable PDF expense summaries.',
    architecture: {
      client: 'Multi-part Image Upload API / Postman / Web Client',
      security: 'Spring Security Filter Chain with Stateless JWT Token Verification & RBAC',
      processing: 'Asynchronous OCR Extraction Engine -> Spring AI Prompt Template Engine -> OpenAI LLM',
      persistence: 'MongoDB NoSQL Document Store with indexing on UserID and Receipt Date',
      reporting: 'Automated PDF Generation Engine producing audit-ready financial summaries'
    },
    keyDecisions: [
      'Stateless JWT Authentication ensuring horizontal scalability without server-side session overhead.',
      'Spring AI structured output converters to enforce strict JSON schemas on LLM extraction results.',
      'Deterministic fallback heuristics ensuring receipt metadata is preserved even if external LLM rate limits trigger.',
      'Optimized MongoDB document schema to accommodate variable vendor metadata without rigid schema migrations.'
    ]
  },
  {
    id: 'real-estate-marketplace',
    title: 'Real Estate Marketplace Web Application',
    subtitle: 'Full-Stack Property Trading & AI Intelligence Platform',
    featured: true,
    category: 'Full-Stack & Distributed Cloud',
    period: 'Live Production App',
    liveUrl: 'https://realestate-ten-psi.vercel.app/',
    githubUrl: 'https://github.com/nvsinha114-svg/realestate',
    summary: 'A full-stack real estate trading platform with multi-criteria property search, HTTP-only JWT authentication, multi-modal Gemini AI for automated listing descriptions, investment ROI calculations, and document verification.',
    tags: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'MySQL', 'Spring Security', 'JWT', 'Google Gemini AI', 'Cloudinary', 'Vercel', 'Render'],
    problem: 'Traditional real estate platforms lack intelligent market analysis tools, automated listing enrichment, and responsive cross-device workflows.',
    solution: 'Built a full-stack platform with Spring Boot REST API and React frontend, integrating Google Gemini AI to analyze deeds, compare properties, generate SEO-friendly descriptions, and compute deterministic ROI metrics.',
    architecture: {
      frontend: 'React with Tailwind CSS, Vite, Responsive UI deployed on Vercel',
      backend: 'Spring Boot 3 REST API deployed on Render with containerized runtime',
      auth: 'Spring Security with secure HTTP-only JWT cookies preventing XSS token theft',
      database: 'MySQL Relational Database with normalized tables, foreign keys, and pagination indices',
      aiEngine: 'Dedicated AI Controller (/api/ai/**) connecting to Gemini AI with prompt guards & deterministic math validation'
    },
    keyDecisions: [
      'Separation of deterministic math (rental yield, ROI, price/sqft computed in Java) from AI synthesis for zero mathematical hallucinations.',
      'Secure HTTP-only cookies for JWT tokens mitigating client-side token leakage.',
      'Server-side pagination and indexed multi-criteria filtering for instant property search results.',
      'Robust fallback heuristics ensuring 100% application uptime even during API key quota exhaustion.'
    ]
  }
];

export const skillsData = {
  languages: [
    { name: 'Java', level: 'Core Specialization', projects: ['Smart Receipt', 'Real Estate Marketplace', 'TechPotli'] },
    { name: 'Python', level: 'Proficient', projects: ['Automation', 'AI Experiments', 'Scripting'] },
    { name: 'SQL', level: 'Advanced', projects: ['Real Estate Marketplace', 'MySQL / PostgreSQL'] },
    { name: 'C', level: 'Academic Foundations', projects: ['System Concepts', 'Data Structures'] }
  ],
  backend: [
    { name: 'Spring Boot', level: 'Core Specialization', projects: ['Smart Receipt', 'Real Estate Marketplace', 'TechPotli'] },
    { name: 'Spring Security', level: 'Advanced', projects: ['JWT Auth', 'RBAC', 'WebSecurityConfig'] },
    { name: 'Spring AI', level: 'Advanced', projects: ['Smart Receipt', 'AI Integration'] },
    { name: 'RESTful APIs', level: 'Advanced', projects: ['Microservices', 'Clean Architecture', 'CRUD Pipelines'] },
    { name: 'JWT & RBAC', level: 'Advanced', projects: ['Stateless Auth', 'HTTP-only Cookies', 'Role Guarding'] },
    { name: 'Spring Data JPA / Hibernate', level: 'Advanced', projects: ['ORM Mapping', 'Entity Relations', 'MySQL'] }
  ],

  ai: [
    { name: 'Spring AI', level: 'Advanced', projects: ['Smart Receipt'] },
    { name: 'OpenAI API', level: 'Proficient', projects: ['Smart Receipt'] },
    { name: 'Google Gemini AI', level: 'Proficient', projects: ['Real Estate Marketplace'] },
    { name: 'AI & LLM Integration', level: 'Proficient', projects: ['Smart Receipt', 'Real Estate Marketplace'] }
  ],
  databases: [
    { name: 'MySQL', level: 'Production Grade', projects: ['Real Estate Marketplace'] },
    { name: 'PostgreSQL', level: 'Proficient', projects: ['Relational Modeling', 'ACID Transactions'] },
    { name: 'MongoDB', level: 'Production Grade', projects: ['TechPotli', 'Smart Receipt App'] }
  ],
  coreCs: [
    { name: 'Data Structures & Algorithms', level: '150+ LeetCode Solved', projects: ['Time/Space Optimization'] },
    { name: 'Object-Oriented Programming (OOP)', level: 'Core Mastery', projects: ['SOLID Principles', 'Design Patterns'] },
    { name: 'Database Management Systems (DBMS)', level: 'Advanced', projects: ['Normalization', 'Indexing', 'Transactions'] },
    { name: 'Computer Networks', level: 'Strong Foundation', projects: ['TCP/IP', 'HTTP/HTTPS', 'REST', 'WebSockets'] },
    { name: 'Operating Systems', level: 'Strong Foundation', projects: ['Process Management', 'Memory', 'Concurrency'] },
    { name: 'System Design Fundamentals', level: 'Applied', projects: ['Layered Architecture', 'Stateless APIs', 'Caching'] }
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
    details: 'Coursework in Data Structures, Algorithms, DBMS, OOP, Operating Systems, Computer Networks, and Software Engineering.'
  },
  {
    institution: 'ISL Jharia',
    degree: 'Intermediate Senior Secondary Education',
    period: '2020 – 2021',
    location: 'Dhanbad, India',
    score: '86%',
    details: 'Physics, Chemistry, and Mathematics curriculum with distinguished academic standing.'
  }
];

export const achievementsData = [
  {
    title: '200+ LeetCode DSA Problems Solved',
    category: 'Competitive Programming & DSA',
    desc: 'Demonstrated consistent problem-solving proficiency across fundamental data structures, graph traversals, and dynamic programming.',
    badge: '200+ Problems',
    link: 'https://leetcode.com/u/Nvsinha/'
  },
  {
    title: 'Rank 6000 in COMEDK Examination',
    category: 'Competitive Entrance Examination',
    desc: 'Secured rank within top percentile among tens of thousands of engineering aspirants across India.',
    badge: 'Top Percentile',
    link: null
  },
  {
    title: 'Appeared at SSB Conference Stage',
    category: 'Leadership & Psychological Evaluation',
    desc: 'Qualified multi-day rigorous assessment battery testing leadership, decision-making under pressure, teamwork, and psychological endurance.',
    badge: 'Defense Selection Board',
    link: null
  }
];