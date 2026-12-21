
export const PROJECTS = [
  {
    title: 'Orbit Portfolio Engine',
    meta: 'WebGL Experience · 2025',
    summary:
      'An interactive 3D portfolio that turns a personal site into a navigable solar system with shader-driven planets and smooth camera transitions.',
    highlights: [
      'Custom GLSL atmosphere and starfield shaders with zero external assets',
      'Scene graph architecture that lazy-loads each destination page',
    ],
    stack: ['Three.js', 'GLSL', 'Vite', 'JavaScript'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Aether Analytics',
    meta: 'Full-Stack Dashboard · 2025',
    summary:
      'Real-time analytics dashboard streaming metrics over WebSockets with virtualized tables, anomaly alerts and exportable reports.',
    highlights: [
      'Sub-50ms live chart updates with incremental WebSocket patches',
      'Role-based access control and audit logging',
    ],
    stack: ['React', 'Node.js', 'WebSocket', 'PostgreSQL'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Pulse Fitness Tracker',
    meta: 'Mobile Web App · 2025',
    summary:
      'Workout logging PWA with offline support, streak tracking, and custom program builder backed by IndexedDB sync.',
    highlights: [
      'Offline-first data layer with background sync when back online',
      'Installable PWA with 60fps spring-animated charts',
    ],
    stack: ['TypeScript', 'PWA', 'IndexedDB', 'CSS'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Nimbus Notes',
    meta: 'Productivity Tool · 2024',
    summary:
      'Markdown note-taking app with bi-directional links, instant full-text search, and a distraction-free writing mode.',
    highlights: [
      'Fuzzy search across 10k+ notes in under 20ms',
      'Slash-command editor with custom block extensions',
    ],
    stack: ['React', 'IndexedDB', 'Web Workers'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Kairo Storefront',
    meta: 'E-Commerce Platform · 2024',
    summary:
      'Headless storefront with cart persistence, Stripe checkout, and server-side rendered product pages for fast first paint.',
    highlights: [
      '99/100 Lighthouse performance on product listing pages',
      'Webhook-driven inventory sync with instant cache invalidation',
    ],
    stack: ['Next.js', 'Stripe', 'Redis', 'Tailwind'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Drift Weather',
    meta: 'Data Visualization · 2024',
    summary:
      'Minimal weather visualizer with animated isobar maps, 7-day trends, and location-aware severe weather alerts.',
    highlights: [
      'Canvas-rendered wind and precipitation particle flows',
      'Graceful fallback across 3 weather API providers',
    ],
    stack: ['Canvas API', 'TypeScript', 'Geolocation'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Lumen Chat',
    meta: 'Realtime Messaging · 2024',
    summary:
      'Group chat app with presence indicators, typing states, optimistic message delivery, and emoji reactions.',
    highlights: [
      'Reconnect-safe message queue with idempotent delivery',
      'Virtualized message list holding thousands of rows at 60fps',
    ],
    stack: ['Socket.IO', 'Express', 'React', 'MongoDB'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Vault Expense Tracker',
    meta: 'Fintech Utility · 2024',
    summary:
      'Personal finance tracker that categorizes transactions automatically and projects monthly cash flow with visual budgets.',
    highlights: [
      'Rule-based transaction classifier with CSV import pipeline',
      'Interactive budget rings and trend sparklines',
    ],
    stack: ['Vue', 'Node.js', 'SQLite', 'Chart.js'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Sketchflow Whiteboard',
    meta: 'Collaboration Tool · 2023',
    summary:
      'Multiplayer whiteboard with infinite canvas, sticky notes, shape recognition, and live cursor broadcasting.',
    highlights: [
      'CRDT-based conflict-free drawing sync across clients',
      'Pressure-sensitive freehand strokes with smoothing',
    ],
    stack: ['Canvas', 'WebRTC', 'CRDT', 'TypeScript'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Echo Music Player',
    meta: 'Audio App · 2023',
    summary:
      'Browser music player with gapless playback, visualizer bars, playlist import, and keyboard-first controls.',
    highlights: [
      'Web Audio API equalizer with real-time spectrum analyzer',
      'IndexedDB track caching for instant resume',
    ],
    stack: ['Web Audio API', 'React', 'IndexedDB'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Trailhead Maps',
    meta: 'Mapping App · 2023',
    summary:
      'Hiking trail explorer with elevation profiles, offline map tiles, and GPX export for route planning.',
    highlights: [
      'Offline tile caching with background prefetch along routes',
      'Elevation profile scrubbing linked to map position',
    ],
    stack: ['MapLibre', 'PWA', 'TypeScript'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Forge CI Dashboard',
    meta: 'DevOps Tool · 2023',
    summary:
      'Pipeline monitoring dashboard aggregating build status, test coverage, and deploy history into a single timeline.',
    highlights: [
      'Provider-agnostic adapters for GitHub Actions and GitLab CI',
      'Live log streaming with virtualized terminal output',
    ],
    stack: ['Node.js', 'GraphQL', 'React', 'Docker'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Quill Docs',
    meta: 'Documentation Engine · 2023',
    summary:
      'Static docs generator with versioned content, instant search, and MDX component embedding for interactive examples.',
    highlights: [
      'Build-time search index with keyboard-driven command palette',
      'Automatic sidebar and breadcrumb generation from file tree',
    ],
    stack: ['Vite', 'MDX', 'TypeScript'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Nova Auth Kit',
    meta: 'Developer Library · 2022',
    summary:
      'Drop-in authentication toolkit offering OAuth providers, magic links, session rotation, and rate-limited endpoints.',
    highlights: [
      'Framework-agnostic core with adapters for Express and Fastify',
      'Refresh-token rotation with reuse detection',
    ],
    stack: ['Node.js', 'JWT', 'OAuth2', 'PostgreSQL'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Pixel Forge Editor',
    meta: 'Creative Tool · 2022',
    summary:
      'Browser pixel-art editor with layers, onion skinning, palette management, and animated GIF export.',
    highlights: [
      '60fps canvas painting with off-screen buffer compositing',
      'Custom palette locking and nearest-color quantization',
    ],
    stack: ['Canvas API', 'TypeScript', 'Vite'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Saffron Recipe Box',
    meta: 'Lifestyle App · 2022',
    summary:
      'Recipe manager with ingredient scaling, step timers, and smart shopping-list generation from selected meals.',
    highlights: [
      'Fraction-aware ingredient scaling engine',
      'Offline-friendly meal planner with drag-and-drop calendar',
    ],
    stack: ['React', 'PWA', 'CSS'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Strata Database GUI',
    meta: 'Developer Tool · 2022',
    summary:
      'Lightweight SQL client with schema browser, query history, result export, and EXPLAIN plan visualization.',
    highlights: [
      'Virtualized result grid handling 100k rows smoothly',
      'Syntax-highlighted SQL editor with schema autocomplete',
    ],
    stack: ['Electron', 'SQLite', 'TypeScript'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Beacon IoT Monitor',
    meta: 'Hardware Dashboard · 2021',
    summary:
      'Device fleet dashboard ingesting MQTT telemetry with alerting thresholds and historical time-series charts.',
    highlights: [
      'MQTT-to-WebSocket bridge with backpressure handling',
      'Configurable alert rules with email and webhook dispatch',
    ],
    stack: ['MQTT', 'Node.js', 'InfluxDB', 'React'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Compass Travel Planner',
    meta: 'Trip Planning · 2021',
    summary:
      'Collaborative itinerary builder with drag-and-drop day plans, budget splitting, and offline export to PDF.',
    highlights: [
      'Real-time multiplayer itinerary editing with presence dots',
      'Conflict-aware date and budget recomputation',
    ],
    stack: ['React', 'Firebase', 'Tailwind'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'Zen Pomodoro Timer',
    meta: 'Focus Utility · 2021',
    summary:
      'Minimal Pomodoro timer with ambient soundscapes, session statistics, and keyboard-only workflow.',
    highlights: [
      'Web Audio ambient loop generator with crossfade',
      'Daily and weekly focus heatmap saved locally',
    ],
    stack: ['Vanilla JS', 'Web Audio API', 'CSS'],
    links: [
      { label: 'Live Demo', url: '#', primary: true },
      { label: 'Source Code', url: '#' },
    ],
  },
];