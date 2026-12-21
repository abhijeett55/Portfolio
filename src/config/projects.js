export const PROJECTS = [
  {
    title: '3D Interactive Developer Portfolio',
    meta: 'Creative Development · 3D Web Experience',
    summary:
      'An immersive 3D developer portfolio that transforms a professional journey into an interactive space exploration, featuring a custom-rendered Earth and three interactive city experiences.',
    highlights: [
      'Implemented custom Three.js scenes, GLSL shaders, and atmospheric Earth rendering',
      'Built cinematic camera transitions and GSAP-powered scrolling experiences',
      'Designed interactive Mumbai, Kolkata, and Bhopal environments to represent different portfolio sections',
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
        label: 'Live Demo',
        url: 'https://abhijeett55.vercel.app/',
        primary: true,
      },
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Portfolio',
      },
    ],
  },
    {
    title: 'Nucleus – Browser-Based IDE',
    meta: 'Developer Tool · Full Stack',
    summary:
      'An open-source browser-based development environment providing a complete coding workspace with a CodeMirror editor, virtual file system, live preview, authentication, and project sharing.',
    highlights: [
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
        label: 'Live Demo',
        url: 'https://nucleus-rho-five.vercel.app/login',
        primary: true,
      },
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Nucleus',
      },
    ],
  },
  {
    title: 'Vaultic – Cloud Storage Platform',
    meta: 'Cloud Storage · Backend Engineering',
    summary:
      'A cloud-based file storage platform built with Angular and Spring Boot, featuring MinIO object storage, Redis caching, and chunked multipart uploads for large files.',
    highlights: [
      'Implemented chunked multipart uploads and tested file transfers up to 2 GB',
      'Integrated MinIO object storage and Redis-based metadata caching',
      'Reported approximately 70% reduction in metadata lookup latency',
    ],
    stack: ['Angular', 'Java', 'Spring Boot', 'Redis', 'MinIO'],
    links: [
      {
        label: 'Live Demo',
        url: 'https://vaultic-abhijeett55.vercel.app/',
        primary: true,
      },
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Vaultic',
      },
    ],
  },
  {
    title: 'Digital Reading Library',
    meta: 'Backend Engineering · Document Management',
    summary:
      'A versioned backend system for managing and distributing digital reading materials, supporting PDFs, articles, books, and slide decks with independent reader progress tracking.',
    highlights: [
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
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Library',
        primary: true,
      },
    ],
  },
  {
    title: 'Alcovia Tool Layer',
    meta: 'AI Backend · API Engineering',
    summary:
      'A FastAPI service exposing eight assistant tools for student-support workflows, with centralized access control, privacy-aware data handling, structured responses, and action logging.',
    highlights: [
      'Developed eight assistant-facing tools for student and support workflows',
      'Implemented role-based data access and sensitive-information filtering',
      'Built automated tests covering privacy, sessions, actions, and data validation',
    ],
    stack: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Pytest',
      'HTTPX',
      'JSON',
      'JSONL',
    ],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/sde-intern-take-home',
        primary: true,
      },
    ],
  },
  {
    title: 'HackerRank Orchestrate – AI Media Buying Agent',
    meta: 'AI Engineering · Multimodal Systems',
    summary:
      'A multimodal AI agent that evaluates advertising campaigns using historical performance evidence, visual creative analysis, and deterministic financial calculations to recommend budget allocations.',
    highlights: [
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
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Hackerrank-orchestrate-december26',
        primary: true,
      },
    ],
  },
  {
    title: 'Angular + Spring Boot E-Commerce',
    meta: 'Open Source · Full Stack Development',
    summary:
      'A full-stack shopping application integrating Angular with Spring Boot REST services, supporting separate administrator and customer workflows.',
    highlights: [
      'Implemented administrator operations for product management and order handling',
      'Developed customer registration, authentication, shopping cart, and order placement workflows',
      'Integrated JWT-based session management with Hibernate and JPA persistence',
    ],
    stack: [
      'Angular 6',
      'TypeScript',
      'Java',
      'Spring Boot',
      'Hibernate',
      'JPA',
      'MySQL',
      'JWT',
    ],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Angular-Springboot',
        primary: true,
      },
    ],
  },
  {
    title: 'Test Prep – Examination Platform Clone',
    meta: 'Freelance Work · Frontend Development',
    summary:
      'A freelance frontend recreation of a test-preparation platform, developed to reproduce the user-facing experience of an existing examination and preparation application.',
    highlights: [
      'Developed as a freelance frontend cloning project',
      'Focused on recreating the reference platform experience',
      'React and TypeScript-based frontend project',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'JavaScript'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/test-prep',
        primary: true,
      },
    ],
  },
  {
    title: 'DetectLungCancer',
    meta: 'Healthcare Application · Frontend Development',
    summary:
      'An Angular-based web application for lung cancer detection and analysis, providing a responsive interface for interacting with the detection system and presenting detection-related information.',
    highlights: [
      'Developed a modular Angular-based application interface',
      'Implemented responsive UI components for the detection-oriented workflow',
      'Organized the frontend using Angular components and services',
    ],
    stack: [
      'Angular',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Angular CLI',
    ],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/detectlungcancer-backend',
        primary: true,
      },
    ],
  },
  {
    title: 'ManualBalancedDb',
    meta: 'Database Systems · C++',
    summary:
      'A lightweight relational database implementation in C++ that explores internal data storage, balanced-tree indexing, record retrieval, and SQL-style query processing.',
    highlights: [
      'Implemented balanced-tree-based indexing for data organization and retrieval',
      'Developed SQL-style operations including CREATE, INSERT, SEARCH, DISPLAY, and DROP',
      'Explored relational database concepts, query processing, and internal data structures',
    ],
    stack: [
      'C++',
      'Balanced Trees',
      'SQL Parser',
      'CMake',
      'Data Structures',
    ],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/ManualBalancedDb',
        primary: true,
      },
    ],
  },
  {
    title: 'Kanban CLI',
    meta: 'Systems Programming · Rust',
    summary:
      'A lightweight terminal-based Kanban board built with Rust for organizing tasks, managing workflows, and tracking progress directly from the command line.',
    highlights: [
      'Implemented terminal-based Kanban board visualization',
      'Developed task creation, deletion, and workflow progression commands',
      'Added CLI configuration and Rust-based application structure',
    ],
    stack: ['Rust', 'Cargo', 'CLI', 'Git'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Kanban',
        primary: true,
      },
    ],
  },
  {
    title: 'Posify – Point of Sale System',
    meta: 'Systems Programming · C++',
    summary:
      'A terminal-based Point of Sale application built with C++ that simplifies item management, rate handling, and basic retail billing operations.',
    highlights: [
      'Implemented item management and product-related operations',
      'Developed rate management for maintaining product prices',
      'Built bill generation and transaction price calculation workflows',
    ],
    stack: ['C++', 'CMake', 'Object-Oriented Programming'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/abhijeett55/Posify-System',
        primary: true,
      },
    ],
  },
];
