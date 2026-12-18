// src/pages/Bhopal.js
import * as THREE from 'three';
import './Bhopal.css';

/* -------------------------------------------------------------------------- */
/*                        EDIT YOUR PROJECT DATA HERE                         */
/* -------------------------------------------------------------------------- */

const PROJECTS = [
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

/* -------------------------------------------------------------------------- */
/*                              GLSL SHADER CODE                              */
/* -------------------------------------------------------------------------- */

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  varying vec3 vWorldDir;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = dir.y;

    vec3 colTop      = vec3(0.11, 0.12, 0.17);
    vec3 colMidUpper = vec3(0.22, 0.19, 0.24);
    vec3 colMidWarm  = vec3(0.45, 0.29, 0.27);
    vec3 colHorizon  = vec3(0.98, 0.43, 0.16);
    vec3 colGlow     = vec3(1.00, 0.68, 0.28);
    vec3 colGround   = vec3(0.04, 0.04, 0.06);

    vec3 sky = mix(colHorizon, colMidWarm, smoothstep(0.0, 0.14, h));
    sky = mix(sky, colMidUpper, smoothstep(0.10, 0.30, h));
    sky = mix(sky, colTop, smoothstep(0.25, 0.65, h));

    float sunBand = exp(-pow((h - 0.025) * 14.0, 2.0));
    float horizonWidth = 1.0 - 0.25 * abs(dir.x);
    sky += colGlow * sunBand * 0.55 * horizonWidth;

    if (h > 0.015) {
      vec2 cloudUV = dir.xz / (h + 0.18);
      cloudUV.x *= 0.45;
      cloudUV.y *= 1.15;

      float drift = uTime * 0.008;
      float c1 = fbm(cloudUV * vec2(1.1, 2.6) + vec2(drift, 0.0));
      float c2 = fbm(cloudUV * vec2(2.4, 5.2) + vec2(-drift * 0.6, 3.1));

      float cloudMask = smoothstep(0.42, 0.78, c1 * 0.65 + c2 * 0.35);
      cloudMask *= smoothstep(0.02, 0.12, h) * (1.0 - smoothstep(0.45, 0.85, h));

      vec3 darkCloud = vec3(0.18, 0.16, 0.22);
      float underLight = smoothstep(0.22, 0.04, h) * smoothstep(0.3, 0.75, c2);
      vec3 litCloud = mix(darkCloud, vec3(1.0, 0.48, 0.18), underLight * 0.85);

      sky = mix(sky, litCloud, cloudMask * 0.78);

      float streak = fbm(vec2(cloudUV.x * 0.8, cloudUV.y * 3.8) + vec2(drift * 0.5, 1.4));
      float streakBand = exp(-pow((h - 0.075) * 15.0, 2.0));
      float streakMask = smoothstep(0.48, 0.76, streak) * streakBand;
      sky = mix(sky, vec3(1.0, 0.56, 0.22), streakMask * 0.75);
    }

    float landLine = 0.004 + 0.003 * sin(dir.x * 28.0) + 0.002 * sin(dir.x * 73.0);
    if (h < landLine) {
      sky = mix(colGround, vec3(0.02, 0.02, 0.03), smoothstep(landLine, -0.02, h));
    }

    float rightBias = smoothstep(-0.2, 0.55, dir.x);
    float cityDot = pow(hash(floor(vec2(dir.x * 320.0, 1.0))), 18.0);
    float cityWave = smoothstep(0.015, 0.0, abs(h - 0.008));
    float flicker = 0.75 + 0.25 * sin(uTime * 2.0 + dir.x * 100.0);
    vec3 cityLights = vec3(1.0, 0.78, 0.42) * cityDot * cityWave * (0.4 + rightBias * 1.3) * flicker;
    sky += cityLights;

    sky += vec3(0.35, 0.15, 0.06) * exp(-abs(h) * 24.0) * 0.35;

    gl_FragColor = vec4(sky, 1.0);
  }
`;

const WATER_VERTEX_SHADER = /* glsl */ `
  uniform mat4 uReflectionMatrix;
  varying vec3 vWorldPos;
  varying vec4 vReflectionCoord;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vReflectionCoord = uReflectionMatrix * worldPos;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uReflectionTex;
  uniform float uTime;
  uniform vec3 uCameraPos;

  varying vec3 vWorldPos;
  varying vec4 vReflectionCoord;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  vec3 computeWaterNormal(vec2 xz, float dist) {
    float t = uTime * 0.55;

    vec2 p1 = vec2(xz.x * 0.35, xz.y * 1.4) + vec2(t * 0.12, t * 0.25);
    vec2 p2 = vec2(xz.x * 0.9, xz.y * 3.2) + vec2(-t * 0.18, t * 0.35);

    float h1 = noise(p1);
    float h2 = noise(p2);

    float eps = 0.15;
    float h1x = noise(p1 + vec2(eps, 0.0));
    float h1z = noise(p1 + vec2(0.0, eps));
    float h2x = noise(p2 + vec2(eps, 0.0));
    float h2z = noise(p2 + vec2(0.0, eps));

    float fadeHighFreq = 1.0 / (1.0 + dist * 0.035);

    float dx = (h1x - h1) * 0.55 + (h2x - h2) * 0.35 * fadeHighFreq;
    float dz = (h1z - h1) * 0.85 + (h2z - h2) * 0.45 * fadeHighFreq;

    dz += cos(xz.y * 0.45 - uTime * 0.9 + xz.x * 0.1) * 0.04;

    float strength = mix(0.55, 0.22, clamp(dist / 80.0, 0.0, 1.0));
    return normalize(vec3(-dx * strength, 1.0, -dz * strength * 1.35));
  }

  void main() {
    vec3 V = normalize(uCameraPos - vWorldPos);
    float dist = length(uCameraPos - vWorldPos);
    vec3 N = computeWaterNormal(vWorldPos.xz, dist);

    vec2 ndc = vReflectionCoord.xy / vReflectionCoord.w;
    vec2 baseUV = ndc * 0.5 + 0.5;

    float distAtten = 1.0 / (1.0 + dist * 0.045);
    vec2 distort = vec2(N.x * 0.055, N.z * 0.13) * distAtten;
    vec2 reflUV = clamp(baseUV + distort, 0.002, 0.998);

    vec3 refl = texture2D(uReflectionTex, reflUV).rgb * 0.55;
    refl += texture2D(uReflectionTex, clamp(reflUV + vec2(0.0, 0.008 * distAtten), 0.002, 0.998)).rgb * 0.25;
    refl += texture2D(uReflectionTex, clamp(reflUV - vec2(0.0, 0.010 * distAtten), 0.002, 0.998)).rgb * 0.20;

    float cosTheta = max(dot(V, N), 0.0);
    float fresnel = pow(1.0 - cosTheta, 3.6);
    fresnel = mix(0.32, 0.94, fresnel);

    vec3 deepWater = vec3(0.045, 0.045, 0.062);
    vec3 shallowTint = vec3(0.085, 0.068, 0.072);

    vec3 waterCol = mix(deepWater, shallowTint, 0.35 * distAtten);
    vec3 finalCol = mix(waterCol, refl, fresnel);

    vec3 sunDir = normalize(vec3(0.08, 0.035, -1.0));
    vec3 H = normalize(sunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 90.0) * 0.35;
    finalCol += vec3(1.0, 0.48, 0.16) * spec * (0.4 + 0.6 * distAtten);

    float trough = smoothstep(-0.15, 0.25, N.z);
    finalCol *= mix(0.86, 1.06, trough);

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

/* -------------------------------------------------------------------------- */
/*                        PROCEDURAL TEXTURE & GEOMETRY                       */
/* -------------------------------------------------------------------------- */

function createPaintedWoodTexture(paintColorHex, weatherDarkness = 0.25) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const base = new THREE.Color(paintColorHex);
  ctx.fillStyle = `#${base.getHexString()}`;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 16; y < 256; y += 28) {
    ctx.fillStyle = `rgba(15, 10, 8, ${0.18 + Math.random() * 0.12})`;
    ctx.fillRect(0, y, 256, 2);
    ctx.fillStyle = `rgba(255, 255, 255, 0.06)`;
    ctx.fillRect(0, y + 2, 256, 1);
  }

  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const w = 10 + Math.random() * 45;
    const h = 1 + Math.random() * 1.5;
    ctx.fillStyle =
      Math.random() > 0.5
        ? `rgba(20, 12, 8, ${weatherDarkness * Math.random() * 0.35})`
        : `rgba(255, 235, 210, ${weatherDarkness * Math.random() * 0.2})`;
    ctx.fillRect(x, y, w, h);
  }

  const grad = ctx.createLinearGradient(0, 180, 0, 256);
  grad.addColorStop(0, 'rgba(18, 14, 12, 0)');
  grad.addColorStop(0.65, 'rgba(16, 12, 10, 0.55)');
  grad.addColorStop(1, 'rgba(10, 8, 7, 0.85)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 180, 256, 76);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkiffHullGeometry(length = 4.4, width = 1.55, height = 0.68) {
  const segLen = 20;
  const segGirth = 10;

  const outerPositions = [];
  const outerUVs = [];
  const outerIndices = [];

  const innerPositions = [];
  const innerUVs = [];
  const innerIndices = [];

  const rimPositions = [];
  const rimUVs = [];
  const rimIndices = [];

  const halfW = width * 0.5;

  function getStationParams(t) {
    const s = t * 2.0 - 1.0;
    let beam;
    if (s < 0) {
      beam = 0.74 + 0.26 * Math.cos(s * Math.PI * 0.5);
    } else {
      beam = Math.pow(Math.cos(s * Math.PI * 0.485), 0.82);
    }

    const yTop = height * 0.42 + height * 0.20 * Math.pow(Math.abs(s), 2.3);
    const yBot = -height * 0.48 + height * 0.24 * Math.pow(Math.abs(s), 3.0);

    return { s, beam, yTop, yBot };
  }

  function evalCrossSection(t, u, inset = 0) {
    const { beam, yTop, yBot } = getStationParams(t);
    const z = (t - 0.5) * length * (inset > 0 ? 0.95 : 1.0);

    const absU = Math.abs(u);
    const signU = Math.sign(u);

    const localHalfW = Math.max(0.03, halfW * beam - inset * 0.9);
    const x = signU * localHalfW * Math.pow(absU, 0.88);

    const profileY = Math.pow(absU, 1.75);
    const botY = yBot + inset * 0.65;
    const topY = yTop - inset * 0.12;
    const y = botY + (topY - botY) * profileY;

    return new THREE.Vector3(x, y, z);
  }

  for (let i = 0; i <= segLen; i++) {
    const t = i / segLen;
    for (let j = 0; j <= segGirth; j++) {
      const u = (j / segGirth) * 2.0 - 1.0;

      const pOut = evalCrossSection(t, u, 0.0);
      outerPositions.push(pOut.x, pOut.y, pOut.z);
      outerUVs.push(t * 1.5, 0.5 + u * 0.5);

      const pIn = evalCrossSection(t, u, 0.075);
      innerPositions.push(pIn.x, pIn.y, pIn.z);
      innerUVs.push(t, 0.5 + u * 0.5);
    }
  }

  const stride = segGirth + 1;
  for (let i = 0; i < segLen; i++) {
    for (let j = 0; j < segGirth; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);

      outerIndices.push(a, b, d);
      outerIndices.push(b, c, d);

      innerIndices.push(a, d, b);
      innerIndices.push(b, d, c);
    }
  }

  const rimSegments = segLen;
  for (let i = 0; i <= rimSegments; i++) {
    const t = i / rimSegments;
    const pOutLeft = evalCrossSection(t, -1.0, 0.0);
    const pInLeft = evalCrossSection(t, -1.0, 0.075);
    const pInRight = evalCrossSection(t, 1.0, 0.075);
    const pOutRight = evalCrossSection(t, 1.0, 0.0);

    pOutLeft.y += 0.025;
    pInLeft.y += 0.03;
    pInRight.y += 0.03;
    pOutRight.y += 0.025;

    rimPositions.push(
      pOutLeft.x, pOutLeft.y, pOutLeft.z,
      pInLeft.x, pInLeft.y, pInLeft.z,
      pInRight.x, pInRight.y, pInRight.z,
      pOutRight.x, pOutRight.y, pOutRight.z
    );
    rimUVs.push(t * 4, 0, t * 4, 1, t * 4, 1, t * 4, 0);
  }

  for (let i = 0; i < rimSegments; i++) {
    const row = i * 4;
    const next = (i + 1) * 4;

    rimIndices.push(row + 0, row + 1, next + 0);
    rimIndices.push(row + 1, next + 1, next + 0);

    rimIndices.push(row + 2, row + 3, next + 2);
    rimIndices.push(row + 3, next + 3, next + 2);
  }

  const outerGeom = new THREE.BufferGeometry();
  outerGeom.setAttribute('position', new THREE.Float32BufferAttribute(outerPositions, 3));
  outerGeom.setAttribute('uv', new THREE.Float32BufferAttribute(outerUVs, 2));
  outerGeom.setIndex(outerIndices);
  outerGeom.computeVertexNormals();

  const innerGeom = new THREE.BufferGeometry();
  innerGeom.setAttribute('position', new THREE.Float32BufferAttribute(innerPositions, 3));
  innerGeom.setAttribute('uv', new THREE.Float32BufferAttribute(innerUVs, 2));
  innerGeom.setIndex(innerIndices);
  innerGeom.computeVertexNormals();

  const rimGeom = new THREE.BufferGeometry();
  rimGeom.setAttribute('position', new THREE.Float32BufferAttribute(rimPositions, 3));
  rimGeom.setAttribute('uv', new THREE.Float32BufferAttribute(rimUVs, 2));
  rimGeom.setIndex(rimIndices);
  rimGeom.computeVertexNormals();

  return { outerGeom, innerGeom, rimGeom };
}

function createRealisticBoat(config) {
  const {
    hullColor = '#e2582b',
    trimColor = '#2b1d14',
    length = 4.4,
    width = 1.55,
    height = 0.68,
    hasOars = false,
    coverTarp = false,
  } = config;

  const boatGroup = new THREE.Group();

  const { outerGeom, innerGeom, rimGeom } = createSkiffHullGeometry(length, width, height);

  const hullTex = createPaintedWoodTexture(hullColor);
  const outerMat = new THREE.MeshStandardMaterial({
    map: hullTex,
    roughness: 0.48,
    metalness: 0.08,
  });

  const innerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(trimColor),
    roughness: 0.82,
    metalness: 0.04,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#1f1510'),
    roughness: 0.55,
    metalness: 0.1,
  });

  boatGroup.add(
    new THREE.Mesh(outerGeom, outerMat),
    new THREE.Mesh(innerGeom, innerMat),
    new THREE.Mesh(rimGeom, rimMat)
  );

  const benchMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4a301e'),
    roughness: 0.78,
  });

  const benchPositions = [-0.28, 0.02, 0.30];
  benchPositions.forEach((tPos) => {
    const z = tPos * length;
    const beamAt =
      tPos < 0
        ? width * (0.74 + 0.26 * Math.cos(tPos * Math.PI))
        : width * Math.pow(Math.cos(tPos * Math.PI * 0.485), 0.82);

    const benchGeo = new THREE.BoxGeometry(beamAt * 0.78, 0.045, 0.24);
    const bench = new THREE.Mesh(benchGeo, benchMat);
    bench.position.set(0, height * 0.12, z);
    boatGroup.add(bench);
  });

  if (hasOars) {
    const oarMat = new THREE.MeshStandardMaterial({ color: '#7c5836', roughness: 0.7 });
    for (const side of [-1, 1]) {
      const oarGeo = new THREE.CylinderGeometry(0.02, 0.028, length * 0.62, 6);
      oarGeo.rotateX(Math.PI * 0.48);
      const oar = new THREE.Mesh(oarGeo, oarMat);
      oar.position.set(side * width * 0.32, height * 0.36, 0.05);
      oar.rotation.z = side * 0.08;
      boatGroup.add(oar);
    }
  }

  if (coverTarp) {
    const tarpMat = new THREE.MeshStandardMaterial({
      color: '#2d5f73',
      roughness: 0.65,
    });
    const tarpGeo = new THREE.CylinderGeometry(
      width * 0.32,
      width * 0.36,
      length * 0.52,
      8,
      1,
      false,
      0,
      Math.PI
    );
    tarpGeo.rotateX(Math.PI * 0.5);
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarp = new THREE.Mesh(tarpGeo, tarpMat);
    tarp.position.set(0, height * 0.16, -0.15);
    boatGroup.add(tarp);
  }

  // Collect unique standard materials for hover glow highlight
  const highlightMaterials = [];
  boatGroup.traverse((obj) => {
    if (obj.isMesh && obj.material && obj.material.isMeshStandardMaterial) {
      obj.material.emissive = new THREE.Color('#ff7a2f');
      obj.material.emissiveIntensity = 0;
      if (!highlightMaterials.includes(obj.material)) {
        highlightMaterials.push(obj.material);
      }
    }
  });

  boatGroup.userData = {
    baseY: 0.02,
    phase: Math.random() * Math.PI * 2,
    pitchAmp: 0.018 + Math.random() * 0.012,
    rollAmp: 0.025 + Math.random() * 0.015,
    baseScale: 1,
    hoverMul: 1,
    hoverTarget: 1,
    highlightMaterials,
    project: null,
  };

  return boatGroup;
}

/* -------------------------------------------------------------------------- */
/*                     VANILLA THREE.JS EXPERIENCE SETUP                      */
/* -------------------------------------------------------------------------- */

const HOVER_MUL = 1.085;

export function createBhopalExperience(container, onBack, buttonParent) {
  if (!container) return null;

  if (window.getComputedStyle(container).position === 'static') {
    container.style.position = 'relative';
  }

  // Where the UFO back button will live (defaults to the same container)
  const btnMount = buttonParent instanceof HTMLElement ? buttonParent : container;
  if (window.getComputedStyle(btnMount).position === 'static') {
    btnMount.style.position = 'relative';
  }

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color('#3b2424');
  scene.fog = new THREE.FogExp2(fogColor, 0.0042);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    container.clientWidth || window.innerWidth,
    container.clientHeight || window.innerHeight
  );
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(
    36,
    (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
    0.2,
    900
  );
  camera.position.set(0.4, 2.25, 11.8);
  camera.lookAt(0.0, 0.85, -40.0);

  const mirrorCamera = new THREE.PerspectiveCamera();
  const reflectionRT = new THREE.WebGLRenderTarget(1024, 1024, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.HalfFloatType,
  });

  const skyGeo = new THREE.SphereGeometry(520, 48, 32);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    uniforms: { uTime: { value: 0 } },
    side: THREE.BackSide,
    depthWrite: false,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  const waterGeo = new THREE.PlaneGeometry(900, 900, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);

  const waterMat = new THREE.ShaderMaterial({
    vertexShader: WATER_VERTEX_SHADER,
    fragmentShader: WATER_FRAGMENT_SHADER,
    uniforms: {
      uReflectionTex: { value: reflectionRT.texture },
      uReflectionMatrix: { value: new THREE.Matrix4() },
      uTime: { value: 0 },
      uCameraPos: { value: new THREE.Vector3() },
    },
  });
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.y = 0;
  scene.add(waterMesh);

  scene.add(new THREE.HemisphereLight('#4b4360', '#261612', 1.15));

  const sunsetDirLight = new THREE.DirectionalLight('#ff7b36', 2.2);
  sunsetDirLight.position.set(8, 6, -65);
  scene.add(sunsetDirLight);

  const fillLight = new THREE.DirectionalLight('#6d79a8', 0.65);
  fillLight.position.set(-12, 14, 18);
  scene.add(fillLight);

  const horizonGroup = new THREE.Group();
  const silhouetteMat = new THREE.MeshBasicMaterial({ color: '#090a0d' });

  const islandMoundGeo = new THREE.SphereGeometry(16, 16, 12);
  islandMoundGeo.scale(1.8, 0.28, 0.9);
  const islandMound = new THREE.Mesh(islandMoundGeo, silhouetteMat);
  islandMound.position.set(-42, 0.4, -155);
  horizonGroup.add(islandMound);

  for (let i = 0; i < 18; i++) {
    const treeGeo = new THREE.DodecahedronGeometry(2.2 + Math.random() * 2.4, 0);
    const tree = new THREE.Mesh(treeGeo, silhouetteMat);
    const ox = (Math.random() - 0.5) * 44;
    const oz = (Math.random() - 0.5) * 10;
    tree.position.set(-42 + ox, 3.2 + Math.random() * 3.8, -155 + oz);
    horizonGroup.add(tree);
  }

  const shoreGeo = new THREE.BoxGeometry(480, 1.6, 4);
  const shoreMesh = new THREE.Mesh(shoreGeo, silhouetteMat);
  shoreMesh.position.set(25, 0.5, -185);
  horizonGroup.add(shoreMesh);
  scene.add(horizonGroup);

  const cityLightCount = 260;
  const cityLightPositions = new Float32Array(cityLightCount * 3);
  const cityLightColors = new Float32Array(cityLightCount * 3);

  for (let i = 0; i < cityLightCount; i++) {
    const x = -50 + Math.pow(Math.random(), 0.75) * 175;
    const y = 1.2 + Math.random() * 2.8;
    const z = -165 - Math.random() * 18;
    cityLightPositions[i * 3] = x;
    cityLightPositions[i * 3 + 1] = y;
    cityLightPositions[i * 3 + 2] = z;

    const warmChoice = Math.random();
    if (warmChoice > 0.25) {
      cityLightColors[i * 3] = 1.0;
      cityLightColors[i * 3 + 1] = 0.74 + Math.random() * 0.2;
      cityLightColors[i * 3 + 2] = 0.32 + Math.random() * 0.25;
    } else {
      cityLightColors[i * 3] = 0.9;
      cityLightColors[i * 3 + 1] = 0.92;
      cityLightColors[i * 3 + 2] = 1.0;
    }
  }

  const cityLightsGeo = new THREE.BufferGeometry();
  cityLightsGeo.setAttribute('position', new THREE.BufferAttribute(cityLightPositions, 3));
  cityLightsGeo.setAttribute('color', new THREE.BufferAttribute(cityLightColors, 3));

  const cityLightsMat = new THREE.PointsMaterial({
    size: 1.35,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const cityLights = new THREE.Points(cityLightsGeo, cityLightsMat);
  scene.add(cityLights);

  const boatsGroup = new THREE.Group();
  scene.add(boatsGroup);

  const boatConfigs = [
    { pos: [4.7, 0, 4.6], rotY: -0.22, hullColor: '#e6b822', trimColor: '#2a1c13', length: 4.7, width: 1.6, height: 0.66, hasOars: true },
    { pos: [7.6, 0, 2.5], rotY: 0.18, hullColor: '#2fa3a8', trimColor: '#1b282a', length: 4.5, width: 1.58, height: 0.64 },
    { pos: [2.1, 0, 1.6], rotY: -0.14, hullColor: '#d94e28', trimColor: '#2c1912', length: 4.2, width: 1.48, height: 0.62, hasOars: true },
    { pos: [-0.4, 0, -0.6], rotY: 0.12, hullColor: '#c7dce0', trimColor: '#243133', length: 4.3, width: 1.5, height: 0.64 },
    { pos: [-3.6, 0, -2.2], rotY: -0.28, hullColor: '#d85a2a', trimColor: '#1f2b2c', length: 4.4, width: 1.52, height: 0.65, coverTarp: true },
    { pos: [2.8, 0, -3.8], rotY: 0.25, hullColor: '#2b9c82', trimColor: '#182724', length: 4.5, width: 1.55, height: 0.66 },
    { pos: [9.2, 0, -2.8], rotY: -0.08, hullColor: '#b8dfd2', trimColor: '#23302d', length: 4.2, width: 1.46, height: 0.62 },
    { pos: [-6.4, 0, -4.5], rotY: 0.3, hullColor: '#3d7ea6', trimColor: '#2e2017', length: 4.3, width: 1.5, height: 0.64 },
    { pos: [0.9, 0, -7.8], rotY: -0.18, hullColor: '#e0a426', trimColor: '#2a1e14', length: 4.2, width: 1.48, height: 0.62 },
    { pos: [-2.2, 0, -11.5], rotY: 0.15, hullColor: '#cc4424', trimColor: '#1c2426', length: 4.0, width: 1.42, height: 0.6 },
  ];

  const boatMeshes = boatConfigs.map((cfg, idx) => {
    const boat = createRealisticBoat(cfg);
    boat.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    boat.rotation.y = cfg.rotY;
    boat.userData.project = PROJECTS[idx % PROJECTS.length];
    boatsGroup.add(boat);
    return boat;
  });

  const distantBoatColors = ['#d95b2b', '#39a8b5', '#e3c33c', '#c8d8d6', '#3b9c7c'];
  for (let i = 0; i < 10; i++) {
    const distBoat = createRealisticBoat({
      hullColor: distantBoatColors[i % distantBoatColors.length],
      length: 3.9,
      width: 1.38,
      height: 0.58,
    });
    const x = -18 + (i / 9) * 42 + (Math.random() - 0.5) * 6;
    const z = -15 - Math.random() * 32;
    distBoat.position.set(x, 0, z);
    distBoat.rotation.y = (Math.random() - 0.5) * 1.1;
    const scaleVal = 0.85 + Math.random() * 0.15;
    distBoat.scale.setScalar(scaleVal);
    distBoat.userData.baseScale = scaleVal;
    distBoat.userData.project =
      PROJECTS[(boatConfigs.length + i) % PROJECTS.length];
    boatsGroup.add(distBoat);
    boatMeshes.push(distBoat);
  }

  /* -------------------------- PROJECT OVERLAY DOM ------------------------- */

  const overlay = document.createElement('div');
  overlay.className = 'bhopal-project-overlay';
  overlay.innerHTML = `
    <div class="bhopal-project-backdrop"></div>
    <article class="bhopal-project-card" role="dialog" aria-modal="true" aria-labelledby="bhopal-project-title">
      <button class="bhopal-project-close" type="button" aria-label="Close project details">&times;</button>
      <div class="bhopal-project-eyebrow"></div>
      <h2 class="bhopal-project-title" id="bhopal-project-title"></h2>
      <p class="bhopal-project-summary"></p>
      <ul class="bhopal-project-highlights"></ul>
      <div class="bhopal-project-stack"></div>
      <div class="bhopal-project-links"></div>
    </article>
  `;
  container.appendChild(overlay);

  const tooltip = document.createElement('div');
  tooltip.className = 'bhopal-boat-tooltip';
  container.appendChild(tooltip);

  const hint = document.createElement('div');
  hint.className = 'bhopal-hint';
  hint.textContent = 'Click a boat to view project details';
  container.appendChild(hint);

  /* --------------------------- UFO BACK BUTTON --------------------------- */

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'bhopal-ufo-back';
  backBtn.setAttribute('aria-label', 'Return to Earth');
  backBtn.title = 'Return to Earth';
  backBtn.innerHTML = `
    <svg viewBox="0 0 64 44" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M21 17c1.2-7.5 5.6-12 11-12s9.8 4.5 11 12H21z"/>
      <ellipse cx="32" cy="20.5" rx="27" ry="7.5" fill="currentColor"/>
      <path fill="currentColor" d="M23.5 23c1.6 7 5.1 11.5 8.5 11.5S38.9 30 40.5 23h-17z"/>
    </svg>
  `;
  btnMount.appendChild(backBtn);

  const handleBack = () => {
    if (typeof onBack === 'function') {
      onBack();
    } else {
      window.dispatchEvent(new CustomEvent('return-to-earth'));
    }
  };
  backBtn.addEventListener('click', handleBack);

  const eyebrowEl = overlay.querySelector('.bhopal-project-eyebrow');
  const titleEl = overlay.querySelector('.bhopal-project-title');
  const summaryEl = overlay.querySelector('.bhopal-project-summary');
  const highlightsEl = overlay.querySelector('.bhopal-project-highlights');
  const stackEl = overlay.querySelector('.bhopal-project-stack');
  const linksEl = overlay.querySelector('.bhopal-project-links');
  const closeBtn = overlay.querySelector('.bhopal-project-close');
  const backdropEl = overlay.querySelector('.bhopal-project-backdrop');

  let modalOpen = false;

  const openProject = (project) => {
    if (!project) return;

    modalOpen = true;

    eyebrowEl.textContent = project.meta || 'PROJECT';
    titleEl.textContent = project.title || '';
    summaryEl.textContent = project.summary || '';

    highlightsEl.innerHTML = '';
    if (project.highlights && project.highlights.length) {
      highlightsEl.style.display = '';
      project.highlights.forEach((h) => {
        const li = document.createElement('li');
        li.textContent = h;
        highlightsEl.appendChild(li);
      });
    } else {
      highlightsEl.style.display = 'none';
    }

    stackEl.innerHTML = '';
    (project.stack || []).forEach((s) => {
      const chip = document.createElement('span');
      chip.className = 'bhopal-project-chip';
      chip.textContent = s;
      stackEl.appendChild(chip);
    });

    linksEl.innerHTML = '';
    (project.links || []).forEach((l) => {
      const a = document.createElement('a');
      a.className = 'bhopal-project-link' + (l.primary ? ' is-primary' : '');
      a.textContent = l.label;
      a.href = l.url || '#';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.addEventListener('click', (ev) => {
        if (!l.url || l.url === '#') ev.preventDefault();
      });
      linksEl.appendChild(a);
    });

    overlay.classList.add('is-open');

    if (hoveredBoat) {
      hoveredBoat.userData.hoverTarget = 1;
      hoveredBoat = null;
    }
    renderer.domElement.style.cursor = '';
    tooltip.classList.remove('is-visible');
  };

  const closeProject = () => {
    modalOpen = false;
    overlay.classList.remove('is-open');
  };

  overlay.addEventListener('click', (e) => {
    if (
      e.target === overlay ||
      e.target === backdropEl ||
      e.target === closeBtn ||
      (closeBtn && closeBtn.contains(e.target))
    ) {
      closeProject();
    }
  });

  /* ------------------------------- RAYCASTING ----------------------------- */

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hoveredBoat = null;

  const findBoatFromObject = (obj) => {
    let cur = obj;
    while (cur && cur !== boatsGroup) {
      if (cur.userData && cur.userData.project) return cur;
      cur = cur.parent;
    }
    return null;
  };

  const pickBoat = (clientX, clientY) => {
    const rect = renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(boatsGroup.children, true);

    for (let i = 0; i < hits.length; i++) {
      const boat = findBoatFromObject(hits[i].object);
      if (boat) return boat;
    }
    return null;
  };

  const onPointerMove = (e) => {
    if (modalOpen) return;

    const boat = pickBoat(e.clientX, e.clientY);

    if (boat !== hoveredBoat) {
      if (hoveredBoat) hoveredBoat.userData.hoverTarget = 1;
      hoveredBoat = boat;

      if (hoveredBoat) {
        hoveredBoat.userData.hoverTarget = HOVER_MUL;
        renderer.domElement.style.cursor = 'pointer';
        tooltip.textContent = `${hoveredBoat.userData.project.title} · View project`;
        tooltip.classList.add('is-visible');
      } else {
        renderer.domElement.style.cursor = '';
        tooltip.classList.remove('is-visible');
      }
    }

    if (hoveredBoat) {
      const cRect = container.getBoundingClientRect();
      tooltip.style.left = e.clientX - cRect.left + 16 + 'px';
      tooltip.style.top = e.clientY - cRect.top - 14 + 'px';
    }
  };

  const onPointerLeave = () => {
    if (hoveredBoat) {
      hoveredBoat.userData.hoverTarget = 1;
      hoveredBoat = null;
    }
    renderer.domElement.style.cursor = '';
    tooltip.classList.remove('is-visible');
  };

  const onClick = (e) => {
    if (modalOpen) return;
    const boat = pickBoat(e.clientX, e.clientY);
    if (boat && boat.userData.project) {
      openProject(boat.userData.project);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && modalOpen) closeProject();
  };

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);
  renderer.domElement.addEventListener('click', onClick);
  window.addEventListener('keydown', onKeyDown);

  /* ------------------------------ ANIMATION ------------------------------- */

  const clock = new THREE.Clock();
  let animId = 0;
  let disposed = false;
  let lastElapsed = 0;

  const updateMirrorCamera = () => {
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);

    mirrorCamera.position.set(camera.position.x, -camera.position.y, camera.position.z);

    const mirroredTarget = new THREE.Vector3(
      camera.position.x + camDir.x * 120,
      -(camera.position.y + camDir.y * 120),
      camera.position.z + camDir.z * 120
    );

    mirrorCamera.up.set(0, 1, 0);
    mirrorCamera.lookAt(mirroredTarget);
    mirrorCamera.fov = camera.fov;
    mirrorCamera.aspect = camera.aspect;
    mirrorCamera.near = camera.near;
    mirrorCamera.far = camera.far;
    mirrorCamera.updateProjectionMatrix();
    mirrorCamera.updateMatrixWorld();

    const reflMatrix = new THREE.Matrix4().multiplyMatrices(
      mirrorCamera.projectionMatrix,
      mirrorCamera.matrixWorldInverse
    );
    waterMat.uniforms.uReflectionMatrix.value.copy(reflMatrix);
  };

  const animate = () => {
    if (disposed) return;
    animId = requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();
    const delta = Math.min(0.05, Math.max(0, elapsed - lastElapsed));
    lastElapsed = elapsed;

    camera.position.x = 0.4 + Math.sin(elapsed * 0.18) * 0.22;
    camera.position.y = 2.25 + Math.sin(elapsed * 0.45) * 0.04;
    camera.lookAt(0.0, 0.85, -40.0);

    skyMat.uniforms.uTime.value = elapsed;
    waterMat.uniforms.uTime.value = elapsed;
    waterMat.uniforms.uCameraPos.value.copy(camera.position);

    const lerpK = 1 - Math.exp(-delta * 9);

    boatMeshes.forEach((boat) => {
      const ud = boat.userData;
      const t = elapsed * 1.15 + ud.phase;

      ud.hoverMul += (ud.hoverTarget - ud.hoverMul) * lerpK;
      const hp = THREE.MathUtils.clamp((ud.hoverMul - 1) / (HOVER_MUL - 1), 0, 1);

      boat.scale.setScalar(ud.baseScale * ud.hoverMul);
      boat.position.y =
        ud.baseY + Math.sin(t) * 0.032 + Math.sin(t * 0.43) * 0.015 + hp * 0.06;
      boat.rotation.x = Math.sin(t * 0.9) * ud.pitchAmp;
      boat.rotation.z = Math.cos(t * 0.75 + 1.1) * ud.rollAmp;

      if (ud.highlightMaterials) {
        for (let i = 0; i < ud.highlightMaterials.length; i++) {
          ud.highlightMaterials[i].emissiveIntensity = hp * 0.5;
        }
      }
    });

    waterMesh.visible = false;
    updateMirrorCamera();
    renderer.setRenderTarget(reflectionRT);
    renderer.clear();
    renderer.render(scene, mirrorCamera);

    renderer.setRenderTarget(null);
    waterMesh.visible = true;
    renderer.render(scene, camera);
  };

  animate();

  /* --------------------------- RESIZE & DISPOSE --------------------------- */

  const handleResize = () => {
    if (disposed) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    reflectionRT.setSize(Math.min(1024, w), Math.min(1024, h));
  };
  window.addEventListener('resize', handleResize);

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('keydown', onKeyDown);
    renderer.domElement.removeEventListener('pointermove', onPointerMove);
    renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
    renderer.domElement.removeEventListener('click', onClick);

    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
    if (hint.parentNode) hint.parentNode.removeChild(hint);
    if (backBtn.parentNode) backBtn.parentNode.removeChild(backBtn);
    backBtn.removeEventListener('click', handleBack);
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }

    reflectionRT.dispose();
    skyGeo.dispose();
    skyMat.dispose();
    waterGeo.dispose();
    waterMat.dispose();
    renderer.dispose();
  };

  return {
    scene,
    camera,
    renderer,
    boats: boatMeshes,
    openProject,
    closeProject,
    dispose,
    resize: handleResize,
    backButton: backBtn,
    back: handleBack,
  };
}

/* -------------------------------------------------------------------------- */
/*                NAMED EXPORT EXPECTED BY src/scenes/EarthScene.js           */
/* -------------------------------------------------------------------------- */

// export function Bhopal(container, onBack) {
//   if (container instanceof HTMLElement) {
//     return createBhopalExperience(container, onBack);
//   }

//   const page = document.createElement('div');
//   page.className = 'bhopal-page';

//   const canvasWrapper = document.createElement('div');
//   canvasWrapper.className = 'bhopal-canvas-wrapper';

//   const vignette = document.createElement('div');
//   vignette.className = 'bhopal-vignette';

//   const hud = document.createElement('div');
//   hud.className = 'bhopal-hud';

//   const tag = document.createElement('span');
//   tag.className = 'bhopal-city-tag';
//   tag.textContent = 'BHOPAL · UPPER LAKE (BHOJTAL)';

//   hud.appendChild(tag);
//   page.appendChild(canvasWrapper);
//   page.appendChild(vignette);
//   page.appendChild(hud);

//   const root = document.getElementById('app') || document.body;
//   root.appendChild(page);

//   // Pass `page` as button mount so the UFO button sits above vignette/HUD
//   const experience = createBhopalExperience(canvasWrapper, onBack, page);

//   return {
//     ...experience,
//     element: page,
//     dispose: () => {
//       if (experience) experience.dispose();
//       if (page.parentNode) page.parentNode.removeChild(page);
//     },
//   };
// }

export function Bhopal(firstArg, secondArg) {
  // Legacy path if anything still calls Bhopal(container, onBack)
  if (firstArg instanceof HTMLElement) {
    return createBhopalExperience(firstArg, secondArg);
  }

  // Page-style path used by EarthScene: new Bhopal(() => this.leaveCity())
  const onBack = typeof firstArg === 'function' ? firstArg : undefined;

  const page = document.createElement('div');
  page.className = 'bhopal-page';
  page.style.opacity = '0';
  page.style.visibility = 'hidden';
  page.style.transition = 'opacity 0.6s ease, visibility 0.6s ease';

  const canvasWrapper = document.createElement('div');
  canvasWrapper.className = 'bhopal-canvas-wrapper';

  const vignette = document.createElement('div');
  vignette.className = 'bhopal-vignette';

  const hud = document.createElement('div');
  hud.className = 'bhopal-hud';

  const tag = document.createElement('span');
  tag.className = 'bhopal-city-tag';
  tag.textContent = 'BHOPAL · UPPER LAKE (BHOJTAL)';

  hud.appendChild(tag);
  page.appendChild(canvasWrapper);
  page.appendChild(vignette);
  page.appendChild(hud);

  const root = document.getElementById('app') || document.body;
  root.appendChild(page);

  // Pass `onBack` and `page` (button mount) so the UFO sits above vignette/HUD
  const experience = createBhopalExperience(canvasWrapper, onBack, page);

  return {
    ...experience,
    element: page,

    // Called by EarthScene right after construction
    show() {
      page.style.opacity = '1';
      page.style.visibility = 'visible';
    },

    // Called by EarthScene.leaveCity()
    hide() {
      page.style.opacity = '0';
      page.style.visibility = 'hidden';
    },

    dispose() {
      if (experience) experience.dispose();
      if (page.parentNode) page.parentNode.removeChild(page);
    },
  };
}

export default Bhopal;