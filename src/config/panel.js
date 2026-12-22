export const APPS = [
  {
    num: '01',
    sfx: '開発',
    kicker: 'DEVELOPER TOOL · FULL STACK',
    title: 'NUCLEUS — BROWSER IDE',
    desc:
      'An open-source browser-based development environment providing a complete coding workspace with CodeMirror, a virtual file system, live preview, authentication, and project sharing.',
    bullets: [
      'Integrated CodeMirror 6 with multi-tab editing and syntax highlighting',
      'Implemented sandboxed HTML, CSS, and JavaScript execution with live preview',
      'Built JWT authentication, GitHub and Google OAuth, and project-sharing workflows',
    ],
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'CodeMirror',
      'JWT',
      'OAuth2',
    ],
    links: [
      {
        label: 'LIVE',
        url: 'https://nucleus-rho-five.vercel.app/login',
        primary: true,
      },
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/Nucleus',
      },
    ],
  },

  {
    num: '02',
    sfx: '宇宙',
    kicker: 'CREATIVE DEVELOPMENT · 3D WEB EXPERIENCE',
    title: '3D INTERACTIVE PORTFOLIO',
    desc:
      'An immersive 3D developer portfolio that transforms a professional journey into an interactive space exploration, featuring a custom-rendered Earth and three interactive city experiences.',
    bullets: [
      'Implemented custom Three.js scenes, GLSL shaders, and atmospheric Earth rendering',
      'Built cinematic camera transitions and GSAP-powered scrolling experiences',
      'Designed interactive Mumbai, Kolkata, and Bhopal environments',
    ],
    stack: [
      'JavaScript',
      'Three.js',
      'GLSL',
      'WebGL',
      'GSAP',
      'Vite',
      'Web Audio API',
    ],
    links: [
      {
        label: 'LIVE',
        url: 'https://abhijeett55.vercel.app/',
        primary: true,
      },
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/Portfolio',
      },
    ],
  },

  {
    num: '03',
    sfx: '雲',
    kicker: 'CLOUD STORAGE · BACKEND ENGINEERING',
    title: 'VAULTIC — CLOUD STORAGE',
    desc:
      'A cloud-based file storage platform built with Angular and Spring Boot, featuring MinIO object storage, Redis caching, and chunked multipart uploads for large files.',
    bullets: [
      'Implemented chunked multipart uploads and tested file transfers up to 2 GB',
      'Integrated MinIO object storage and Redis-based metadata caching',
      'Achieved approximately 70% reduction in metadata lookup latency',
    ],
    stack: [
      'Angular',
      'Java',
      'Spring Boot',
      'Redis',
      'MinIO',
      'REST APIs',
    ],
    links: [
      {
        label: 'LIVE',
        url: 'https://vaultic-abhijeett55.vercel.app/',
        primary: true,
      },
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/Vaultic',
      },
    ],
  },

  {
    num: '04',
    sfx: '本',
    kicker: 'BACKEND ENGINEERING · DOCUMENT MANAGEMENT',
    title: 'DIGITAL READING LIBRARY',
    desc:
      'A versioned backend system for managing and distributing digital reading materials, supporting PDFs, articles, books, and slide decks with independent reader progress tracking.',
    bullets: [
      'Designed material and version management with draft, live, and archived states',
      'Implemented publishing workflows that preserve historical versions',
      'Designed reader-specific progress tracking across different material types',
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'PostgreSQL',
      'JUnit 5',
      'Mockito',
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/Library',
        primary: true,
      },
    ],
  },

  {
    num: '05',
    sfx: '試験',
    kicker: 'FREELANCE WORK · FRONTEND DEVELOPMENT',
    title: 'TEST PREP PLATFORM',
    desc:
      'A freelance frontend recreation of a test-preparation platform, developed to reproduce the user-facing experience of an existing examination and preparation application.',
    bullets: [
      'Developed as a freelance frontend cloning project',
      'Focused on recreating the reference platform experience',
      'Built using a React and TypeScript-based frontend architecture',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'JavaScript',
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/test-prep',
        primary: true,
      },
    ],
  },

  {
    num: '06',
    sfx: '知能',
    kicker: 'AI ENGINEERING · MULTIMODAL SYSTEMS',
    title: 'HACKERRANK ORCHESTRATE',
    desc:
      'A multimodal AI media buying agent that evaluates advertising campaigns using historical performance evidence, visual creative analysis, and deterministic financial calculations to recommend budget allocations.',
    bullets: [
      'Integrated Ollama, Moondream VLM, and Qwen 2.5 for creative analysis and contextual reasoning',
      'Built SQLite-based evidence retrieval with date-aware filtering to prevent future data leakage',
      'Implemented deterministic CPA, net-value calculations, financial constraints, and independent output evaluation',
    ],
    stack: [
      'Python',
      'SQLite',
      'Pandas',
      'Ollama',
      'Moondream',
      'Qwen 2.5',
    ],
    links: [
      {
        label: 'CODE',
        url: 'https://github.com/abhijeett55/Hackerrank-orchestrate-december26',
        primary: true,
      },
    ],
  },
];


export const SKILLS = [
  { group: 'LANGUAGES', items: ['Java 17/21', 'JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { group: 'FRONTEND', items: ['React', 'Angular', 'HTML5', 'CSS3', 'RxJS', 'Angular Material', 'Bootstrap'] },
  { group: 'BACKEND', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'JPA', 'Hibernate', 'FastAPI', 'SQLAlchemy', 'REST APIs', 'GraphQL'] },
  { group: 'DATABASES', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'SQLite'] },
  { group: 'DEVOPS & CLOUD', items: ['Docker', 'Docker Compose', 'Jenkins', 'GitHub Actions', 'CI/CD', 'AWS', 'Linux', 'Git', 'GitHub', 'Maven'] },
  { group: 'TOOLS, 3D & CORE', items: ['Three.js', 'GLSL', 'WebGL', 'GSAP', 'Vite', 'Apache Kafka', 'JUnit 5', 'Mockito', 'Postman', 'MinIO', 'System Design', 'Microservices'] },
];

export const EDUCATION = [
  {
    step: "01",
    short: "MCA · POSTGRADUATE",
    degree: "Master of Computer Applications (MCA)",
    institution: "VIT Bhopal University",
    years: "2024 — 2026",
    score: "CGPA 8.18 / 10",
    location: "Bhopal, Madhya Pradesh, India",
    summary:
      "Pursued postgraduate studies in computer applications, focusing on software engineering, advanced programming, database management, backend development, and modern application architecture.",
    highlights: [
      "Focus: Java, Spring Boot, Backend Engineering and Distributed Systems",
      "Developed full-stack applications and backend engineering projects",
    ],
  },
  {
    step: "02",
    short: "B.SC. · COMPUTER SCIENCE",
    degree: "Bachelor of Science — Computer Science",
    institution: "Guru Nanak Khalsa College of Arts, Commerce and Science",
    years: "2020 — 2023",
    score: "CGPA 8.14 / 10",
    location: "Matunga, Mumbai, Maharashtra, India",
    summary:
      "Completed undergraduate studies in Computer Science at the University of Mumbai, developing foundations in programming, algorithms, databases, computer systems, and software development.",
    highlights: [
      "Affiliated with the University of Mumbai",
      "Built foundational programming and software development skills",
      "Explored computer science concepts through academic projects",
    ],
  },
  {
    step: "03",
    short: "HSC · CLASS XII",
    degree: "Higher Secondary Certificate (HSC) — PCMB + IT",
    institution: "Kirti M. Doongursee College of Arts, Science and Commerce",
    years: "2018 — 2020",
    score: "67.2%",
    location: "Dadar, Mumbai, Maharashtra, India",
    summary:
      "Completed higher secondary education in the science stream with Physics, Chemistry, Mathematics, Biology and Information Technology, building analytical and scientific problem-solving foundations.",
    highlights: [
      "Stream: PCMB with Information Technology",
      "Developed foundations in mathematics, sciences and computing",
      "Studied at Deccan Education Society's Kirti College",
    ],
  },
  {
    step: "04",
    short: "SSC · CLASS X",
    degree: "Secondary School Certificate (SSC)",
    institution: "Kamal Vasudev Vaykola English School",
    years: "2008 — 2018",
    score: "80.4%",
    location: "Vikhroli, Mumbai, Maharashtra, India",
    summary:
      "Completed secondary education in Mumbai, building a strong academic foundation while developing an early interest in computers, technology and logical problem-solving.",
    highlights: [
      "Early exposure to Scratch programming",
      "Learned Linux fundamentals and basic computer operations",
      "Developed an early interest in programming and technology",
    ],
  },
];
