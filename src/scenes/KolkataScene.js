import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*                   EDIT YOUR EDUCATION DATA HERE (4 SLIDES)                 */
/* -------------------------------------------------------------------------- */

export const EDUCATION = [
  {
    step: "01",
    short: "B.TECH · CSE",
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Your University Name",
    years: "2019 — 2023",
    score: "CGPA 8.7 / 10",
    location: "City, Country",
    summary:
      "Core computer science degree covering data structures, algorithms, operating systems, DBMS, computer networks and software engineering, with a focus on distributed systems and applied web engineering.",
    highlights: [
      "Final-year project: interactive 3D WebGL portfolio (this experience)",
      "Coursework: DSA, OS, DBMS, Computer Networks, OOP, System Design",
    ],
  },
  {
    step: "02",
    short: "HIGHER SECONDARY",
    degree: "Higher Secondary (Class XII) — Science",
    institution: "Your School / College Name",
    years: "2017 — 2019",
    score: "92%",
    location: "City, Country",
    summary:
      "Completed senior secondary education with Physics, Chemistry, Mathematics and Computer Science; built foundational programming and problem-solving skills.",
    highlights: [
      "Awarded school merit certificate for academic performance",
      "Intro to programming and mathematics olympiad participation",
    ],
  },
  {
    step: "03",
    short: "SECONDARY",
    degree: "Secondary (Class X)",
    institution: "Your School Name",
    years: "2015 — 2017",
    score: "94%",
    location: "City, Country",
    summary:
      "Completed secondary education with distinction across mathematics, sciences and languages; first exposure to computer fundamentals.",
    highlights: [
      "Top 5% of graduating class",
      "School science exhibition — winner (working robotics model)",
    ],
  },
  {
    step: "04",
    short: "CERTIFICATIONS",
    degree: "Certifications & Continuous Learning",
    institution: "Coursera · Udemy · Open Source",
    years: "2020 — Present",
    score: "4+ credentials",
    location: "Remote",
    summary:
      "Ongoing professional development in full-stack engineering, cloud deployment, and real-time 3D graphics.",
    highlights: [
      "Cloud & DevOps fundamentals — CI/CD pipelines and containerised deploys",
      "Advanced JavaScript / TypeScript and modern frontend architecture",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                             BRIDGE / SLIDE CONFIG                          */
/* -------------------------------------------------------------------------- */

const BRIDGE_Z = -34;
const DECK_Y = 7.6;
const BRIDGE_START = -58;
const BRIDGE_END = 58;

// 4 camera stations, left → right along the bridge
const SLIDES = [
  { camX: -50, lookX: -42 },
  { camX: -17, lookX: -10 },
  { camX: 17, lookX: 24 },
  { camX: 50, lookX: 57 },
];

// marker (3D sprite) x positions on the bridge, left → right
const MARKER_X = [-46, -13, 21, 54];

/* -------------------------------------------------------------------------- */
/*                                GLSL SHADERS                                */
/* -------------------------------------------------------------------------- */

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(wp.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vWorldDir;
  uniform float uTime;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = r * p * 2.02 + vec2(11.3, 7.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = dir.y;

    vec3 colTop = vec3(0.13, 0.10, 0.16);
    vec3 colMid = vec3(0.26, 0.21, 0.27);
    vec3 colHor = vec3(0.40, 0.32, 0.36);
    vec3 colWarm = vec3(0.62, 0.44, 0.34);

    vec3 col = mix(colHor, colMid, smoothstep(0.0, 0.30, max(h, 0.0)));
    col = mix(col, colTop, smoothstep(0.28, 0.85, max(h, 0.0)));

    float glow = exp(-pow((h - 0.015) * 10.0, 2.0)) * exp(-pow(dir.x * 1.1, 2.0));
    col = mix(col, colWarm, glow * 0.55);

    if (h > 0.005) {
      vec2 uv = dir.xz / (h + 0.22);
      float drift = uTime * 0.004;
      float c1 = fbm(uv * vec2(0.6, 1.3) + vec2(drift, 0.0));
      float c2 = fbm(uv * vec2(1.7, 2.9) + vec2(-drift * 0.5, 3.3));
      float cloud = smoothstep(0.38, 0.82, c1 * 0.62 + c2 * 0.38);
      cloud *= smoothstep(0.005, 0.12, h) * (1.0 - smoothstep(0.55, 0.92, h));
      vec3 cloudDark = vec3(0.12, 0.09, 0.15);
      vec3 cloudLit = vec3(0.36, 0.28, 0.33);
      float lit = 1.0 - smoothstep(0.0, 0.32, h);
      col = mix(col, mix(cloudDark, cloudLit, lit * 0.8), cloud * 0.72);
    }

    col = mix(col, colHor, exp(-abs(h) * 14.0) * 0.5);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const WATER_VERT = /* glsl */ `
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

const WATER_FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uReflectionTex;
  uniform float uTime;
  uniform vec3 uCameraPos;
  uniform vec3 uFogColor;

  varying vec3 vWorldPos;
  varying vec4 vReflectionCoord;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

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

  vec3 computeNormal(vec2 xz, float dist) {
    float t = uTime * 0.6;

    vec2 p1 = vec2(xz.x * 0.35, xz.y * 1.6) + vec2(t * 0.10, t * 0.22);
    vec2 p2 = vec2(xz.x * 1.1, xz.y * 3.8) + vec2(-t * 0.16, t * 0.30);

    float h1 = noise(p1);
    float h2 = noise(p2);

    float eps = 0.18;
    float h1x = noise(p1 + vec2(eps, 0.0));
    float h1z = noise(p1 + vec2(0.0, eps));
    float h2x = noise(p2 + vec2(eps, 0.0));
    float h2z = noise(p2 + vec2(0.0, eps));

    float fade = 1.0 / (1.0 + dist * 0.03);

    float dx = (h1x - h1) * 0.5 + (h2x - h2) * 0.4 * fade;
    float dz = (h1z - h1) * 0.9 + (h2z - h2) * 0.5 * fade;

    dz += cos(xz.y * 0.5 - uTime * 0.8 + xz.x * 0.1) * 0.03;

    float strength = mix(0.5, 0.18, clamp(dist / 90.0, 0.0, 1.0));
    return normalize(vec3(-dx * strength, 1.0, -dz * strength * 1.6));
  }

  void main() {
    vec3 V = normalize(uCameraPos - vWorldPos);
    float dist = length(uCameraPos - vWorldPos);
    vec3 N = computeNormal(vWorldPos.xz, dist);

    vec2 ndc = vReflectionCoord.xy / vReflectionCoord.w;
    vec2 baseUV = ndc * 0.5 + 0.5;

    float att = 1.0 / (1.0 + dist * 0.03);
    vec2 distort = vec2(N.x * 0.10, N.z * 0.26) * att;

    vec3 refl = vec3(0.0);
    float wsum = 0.0;
    const int TAPS = 12;
    for (int i = 0; i < TAPS; i++) {
      float fi = float(i) / float(TAPS - 1);
      float off = (fi - 0.5) * 0.5 * att;
      float jitterX = (noise(vec2(vWorldPos.x * 0.55 + fi * 17.0, vWorldPos.z * 0.5 + uTime * 0.9)) - 0.5) * 0.05 * att;
      vec2 suv = clamp(baseUV + distort + vec2(jitterX, off), vec2(0.002), vec2(0.998));
      float w = exp(-pow((fi - 0.5) * 2.4, 2.0));
      refl += texture2D(uReflectionTex, suv).rgb * w;
      wsum += w;
    }
    refl /= wsum;

    float warmLum = max(refl.r - refl.b * 0.4, 0.0);
    refl += vec3(1.0, 0.55, 0.18) * warmLum * 0.25 * att;

    float fres = pow(1.0 - max(dot(V, N), 0.0), 3.2);
    fres = mix(0.35, 0.96, fres);

    vec3 deepWater = vec3(0.016, 0.015, 0.022);
    vec3 col = mix(deepWater, refl, fres);

    float shim = 0.85 + 0.3 * noise(vec2(vWorldPos.x * 1.2, vWorldPos.z * 2.4 - uTime * 1.2));
    col *= mix(1.0, shim, 0.5 * fres);

    col = mix(col, uFogColor, smoothstep(120.0, 320.0, dist) * 0.8);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* -------------------------------------------------------------------------- */
/*                            PROCEDURAL HELPERS                              */
/* -------------------------------------------------------------------------- */

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBeamsGeometry(segments) {
  const pos = [];

  const dir = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up2 = new THREE.Vector3();
  const refUp = new THREE.Vector3(0, 1, 0);
  const refSide = new THREE.Vector3(1, 0, 0);

  const corners = (p, w, h) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    return [
      new THREE.Vector3().copy(p).addScaledVector(right, -hw).addScaledVector(up2, -hh),
      new THREE.Vector3().copy(p).addScaledVector(right, hw).addScaledVector(up2, -hh),
      new THREE.Vector3().copy(p).addScaledVector(right, hw).addScaledVector(up2, hh),
      new THREE.Vector3().copy(p).addScaledVector(right, -hw).addScaledVector(up2, hh),
    ];
  };

  const addTri = (a, b, c) => {
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  for (let i = 0; i < segments.length; i++) {
    const s = segments[i];
    dir.subVectors(s.p1, s.p0);
    const len = dir.length();
    if (len < 1e-4) continue;
    dir.divideScalar(len);

    const ref = Math.abs(dir.y) > 0.92 ? refSide : refUp;
    right.crossVectors(dir, ref).normalize();
    up2.crossVectors(right, dir).normalize();

    const a = corners(s.p0, s.w || 0.28, s.h || 0.28);
    const b = corners(s.p1, s.w || 0.28, s.h || 0.28);

    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4;
      addTri(a[k], a[k2], b[k2]);
      addTri(a[k], b[k2], b[k]);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/* -------------------------------------------------------------------------- */
/*                              KOLKATA SCENE                                 */
/* -------------------------------------------------------------------------- */

export class KolkataScene {
  constructor(parentElement, onBack) {
    this.root = parentElement;
    this.onBack = onBack;

    this.container = document.createElement("div");
    this.container.className = "kolkata-3d-container";
    parentElement.appendChild(this.container);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x4a3d49, 0.0034);

    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 1200);
    this.camera.position.set(SLIDES[0].camX, 2.4, 19.5);

    this.slideIndex = 0;
    this.hoverIndex = -1;
    this.cardOpen = false; // card hidden until a marker is clicked

    this.camX = SLIDES[0].camX;
    this.camLookX = SLIDES[0].lookX;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x1c1620, 1);
    this.container.appendChild(this.renderer.domElement);

    const canHalfFloat =
      this.renderer.capabilities.isWebGL2 &&
      (this.renderer.extensions.has("EXT_color_buffer_float") ||
        this.renderer.extensions.has("EXT_color_buffer_half_float"));

    this.mirrorCamera = new THREE.PerspectiveCamera();
    this.reflectionRT = new THREE.WebGLRenderTarget(1024, 1024, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: canHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
    });

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.glowTex = this.createGlowTexture();

    this.initLights();
    this.createSky();
    this.createWater();
    this.bridge = this.createBridge();
    this.createDeckLights();
    this.createBanks();
    this.createFarBank();
    this.createDistantBridge();
    this.createMarkers();

    this.setupUI();
    this.setupInput();

    this.lastTime = performance.now() * 0.001;
    this.animate = this.animate.bind(this);
    this.animateId = requestAnimationFrame(this.animate);
  }

  /* --------------------------------- LIGHTS -------------------------------- */

  initLights() {
    this.scene.add(new THREE.HemisphereLight(0x55527a, 0x140e12, 0.75));

    const moon = new THREE.DirectionalLight(0x8d92c0, 0.45);
    moon.position.set(-40, 70, 40);
    this.scene.add(moon);

    const rim = new THREE.DirectionalLight(0xff9a55, 0.25);
    rim.position.set(0, 8, -60);
    this.scene.add(rim);
  }

  /* ---------------------------------- SKY ---------------------------------- */

  createSky() {
    this.skyGeo = new THREE.SphereGeometry(600, 48, 32);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: { uTime: { value: 0 } },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    const sky = new THREE.Mesh(this.skyGeo, this.skyMat);
    sky.frustumCulled = false;
    this.scene.add(sky);
  }

  /* --------------------------------- WATER --------------------------------- */

  createWater() {
    const geo = new THREE.PlaneGeometry(760, 760, 1, 1);
    geo.rotateX(-Math.PI / 2);

    this.waterMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      uniforms: {
        uReflectionTex: { value: this.reflectionRT.texture },
        uReflectionMatrix: { value: new THREE.Matrix4() },
        uTime: { value: 0 },
        uCameraPos: { value: new THREE.Vector3() },
        uFogColor: { value: new THREE.Vector3(0.36, 0.29, 0.33) },
      },
    });

    this.waterMesh = new THREE.Mesh(geo, this.waterMat);
    this.waterMesh.position.y = 0;
    this.scene.add(this.waterMesh);
  }

  /* --------------------------------- BRIDGE -------------------------------- */

  createBridge() {
    const Z = BRIDGE_Z;
    const DECK = DECK_Y;
    const START = BRIDGE_START;
    const END = BRIDGE_END;
    const STEP = 4;
    const HALF_DEPTH = 2.4;

    const trussH = (x) => {
      const g1 = Math.exp(-Math.pow((x + 34) / 10, 2));
      const g2 = Math.exp(-Math.pow((x - 34) / 10, 2));
      const g3 = 0.55 * Math.exp(-Math.pow(x / 18, 2));
      return 4.4 + 9.8 * ((g1 + g2 + g3) / 1.55);
    };

    const segments = [];
    const addSeg = (x0, y0, z0, x1, y1, z1, w = 0.26, h = 0.26) => {
      segments.push({
        p0: new THREE.Vector3(x0, y0, z0),
        p1: new THREE.Vector3(x1, y1, z1),
        w,
        h,
      });
    };

    for (const side of [-1, 1]) {
      const z = Z + side * HALF_DEPTH;

      for (let x = START + 2; x <= END - 2; x += STEP) {
        const top = DECK + trussH(x);
        addSeg(x, DECK, z, x, top, z, 0.3, 0.3);
      }

      for (let x = START; x < END; x += STEP) {
        const x2 = Math.min(x + STEP, END);
        const top1 = DECK + trussH(x);
        const top2 = DECK + trussH(x2);

        addSeg(x, top1, z, x2, top2, z, 0.34, 0.34);
        addSeg(x, DECK, z, x2, DECK, z, 0.34, 0.34);
        addSeg(
          x, DECK + trussH(x) * 0.55, z,
          x2, DECK + trussH(x2) * 0.55, z,
          0.2, 0.2
        );

        addSeg(x, DECK, z, x2, top2, z, 0.2, 0.2);
        addSeg(x, top1, z, x2, DECK, z, 0.2, 0.2);
      }
    }

    for (let x = START + 2; x <= END - 2; x += STEP * 2) {
      const top = DECK + trussH(x);
      addSeg(x, top, Z - HALF_DEPTH, x, top, Z + HALF_DEPTH, 0.26, 0.26);

      const x2 = Math.min(x + STEP * 2, END);
      const top2 = DECK + trussH(x2);
      addSeg(x, top, Z - HALF_DEPTH, x2, top2, Z + HALF_DEPTH, 0.16, 0.16);
      addSeg(x, top, Z + HALF_DEPTH, x2, top2, Z - HALF_DEPTH, 0.16, 0.16);
    }

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x191419,
      roughness: 0.62,
      metalness: 0.38,
      side: THREE.DoubleSide,
    });
    const beamMesh = new THREE.Mesh(buildBeamsGeometry(segments), steelMat);
    beamMesh.frustumCulled = false;
    this.scene.add(beamMesh);

    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x120f14,
      roughness: 0.7,
      metalness: 0.3,
    });
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(END - START + 4, 0.5, 7.4),
      deckMat
    );
    deck.position.set((START + END) / 2, DECK - 0.25, Z);
    this.scene.add(deck);

    return { BRIDGE_Z: Z, DECK_Y: DECK, START, END, trussH };
  }

  /* ------------------------------ DECK LIGHTS ------------------------------ */

  createDeckLights() {
    const { BRIDGE_Z: Z, DECK_Y: DECK, START, END } = this.bridge;

    const positions = [];
    const colors = [];

    for (let x = START; x <= END; x += 2.1) {
      for (const dz of [3.05, -3.05]) {
        positions.push(x + (Math.random() - 0.5) * 0.25, DECK + 0.85, Z + dz);
        const w = 0.85 + Math.random() * 0.3;
        colors.push(1.0 * w, 0.58 * w, 0.2 * w);
      }
    }

    for (const side of [-1, 1]) {
      for (let x = 62; x <= 86; x += 3) {
        positions.push(side * x, DECK + 0.85, Z + 3.05);
        colors.push(0.95, 0.55, 0.19);
        positions.push(side * x, DECK + 0.85, Z - 3.05);
        colors.push(0.95, 0.55, 0.19);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 2.1,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);

    const lineMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.3, 1.25, 0.45),
      toneMapped: false,
    });
    for (const dz of [3.06, -3.06]) {
      const lineGeo = new THREE.BoxGeometry(END - START + 56, 0.08, 0.08);
      const line = new THREE.Mesh(lineGeo, lineMat);
      line.position.set(0, DECK + 0.72, Z + dz);
      this.scene.add(line);
    }

    for (const px of [-44, -18, 8, 34, 54]) {
      const pl = new THREE.PointLight(0xff8f3c, 170, 46, 2);
      pl.position.set(px, DECK + 0.3, Z + 1.8);
      this.scene.add(pl);
    }
  }

  /* ----------------------------- BANKS + APPROACH --------------------------- */

  createBanks() {
    const { BRIDGE_Z: Z, DECK_Y: DECK, END } = this.bridge;
    const bankMat = new THREE.MeshStandardMaterial({ color: 0x0e0c12, roughness: 0.95 });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x16131b,
      roughness: 0.85,
      metalness: 0.08,
    });

    const rnd = mulberry32(2024);

    for (const side of [-1, 1]) {
      const edge = side * (END + 0.5);
      const slabLen = 180;

      const slab = new THREE.Mesh(new THREE.BoxGeometry(slabLen, 1.3, 420), bankMat);
      slab.position.set(edge + side * slabLen * 0.5, 0.25, -40);
      this.scene.add(slab);

      const abut = new THREE.Mesh(new THREE.BoxGeometry(9, DECK, 9.4), stoneMat);
      abut.position.set(side * (END + 3.5), DECK * 0.5, Z);
      this.scene.add(abut);

      const road = new THREE.Mesh(new THREE.BoxGeometry(48, 0.5, 7.3), stoneMat);
      road.position.set(side * (END + 29), DECK - 0.25, Z);
      this.scene.add(road);

      const wall = new THREE.Mesh(new THREE.BoxGeometry(46, DECK - 0.55, 6.3), bankMat);
      wall.position.set(side * (END + 29), (DECK - 0.55) * 0.5, Z);
      this.scene.add(wall);

      for (let i = 0; i < 22; i++) {
        const bx = side * (64 + rnd() * 46);
        const bz = -76 + rnd() * 104;
        if (Math.abs(bz - Z) < 8 && Math.abs(bx) < 84) continue;
        const bh = 4 + rnd() * 13;
        const bw = 5 + rnd() * 6;
        const bd = 5 + rnd() * 6;
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bankMat);
        b.position.set(bx, 0.85 + bh * 0.5, bz);
        this.scene.add(b);
      }
    }

    const positions = [];
    const colors = [];
    for (let i = 0; i < 120; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const bx = side * (60 + Math.random() * 60);
      const bz = -70 + Math.random() * 100;
      positions.push(bx, 1.5 + Math.random() * 2.5, bz);
      if (Math.random() > 0.3) colors.push(1.0, 0.7, 0.34);
      else colors.push(0.85, 0.9, 1.0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 1.5,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  /* -------------------------------- FAR BANK -------------------------------- */

  createFarBank() {
    const bankMat = new THREE.MeshStandardMaterial({ color: 0x0c0a10, roughness: 0.95 });
    const rnd = mulberry32(77);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(460, 1.2, 240), bankMat);
    slab.position.set(0, 0.3, -218);
    this.scene.add(slab);

    for (let i = 0; i < 34; i++) {
      const x = -130 + i * 8 + (rnd() - 0.5) * 4;
      const h = 3 + rnd() * 12;
      const w = 6 + rnd() * 6;
      const d = 6 + rnd() * 6;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bankMat);
      b.position.set(x, 0.9 + h * 0.5, -104 - rnd() * 18);
      this.scene.add(b);
    }

    const positions = [];
    const colors = [];
    for (let i = 0; i < 260; i++) {
      const x = -120 + Math.random() * 240;
      const y = 1.2 + Math.random() * 3.4;
      const z = -102 - Math.random() * 16;
      positions.push(x, y, z);
      const r = Math.random();
      if (r < 0.6) colors.push(1.0, 0.72, 0.36);
      else if (r < 0.85) colors.push(0.9, 0.94, 1.0);
      else colors.push(0.4, 0.82, 1.0);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 1.7,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  /* -------------------------- DISTANT CABLE BRIDGE -------------------------- */

  createDistantBridge() {
    const positions = [];
    const colors = [];
    const z = -150;

    for (let x = -215; x <= -80; x += 2.6) {
      positions.push(x, 3.4, z);
      colors.push(0.55, 0.52, 1.0);
    }

    for (const px of [-168, -124]) {
      for (let y = 3.4; y <= 24; y += 1.6) {
        positions.push(px, y, z);
        colors.push(0.72, 0.6, 1.0);
      }
      for (let k = 0; k < 12; k++) {
        const t = k / 11;
        positions.push(px + 20 * t, 24 - 20 * t, z);
        colors.push(0.45, 0.4, 0.9);
        positions.push(px - 20 * t, 24 - 20 * t, z);
        colors.push(0.45, 0.4, 0.9);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 1.5,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  /* -------------------------- 3D EDUCATION MARKERS -------------------------- */

  createMarkers() {
    this.markers = [];

    MARKER_X.forEach((mx, i) => {
      const edu = EDUCATION[i % EDUCATION.length];
      const tex = this.createMarkerTexture(edu);

      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        toneMapped: false,
      });
      const sprite = new THREE.Sprite(mat);

      const baseY = this.bridge.DECK_Y + this.bridge.trussH(mx) + 3.8;
      sprite.position.set(mx, baseY, this.bridge.BRIDGE_Z + 1.0);

      const baseScale = 7.0;
      sprite.scale.set(baseScale, baseScale, 1);

      sprite.userData = { index: i, baseY, baseScale };

      this.scene.add(sprite);
      this.markers.push(sprite);
    });
  }

  createMarkerTexture(edu) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    grad.addColorStop(0, "rgba(255, 176, 84, 0.95)");
    grad.addColorStop(0.42, "rgba(255, 140, 46, 0.4)");
    grad.addColorStop(1, "rgba(255, 120, 20, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(128, 128, 126, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(128, 128, 70, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(14, 10, 16, 0.86)";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(255, 196, 120, 0.92)";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffe8c8";
    ctx.font = 'bold 62px "Courier New", monospace';
    ctx.fillText(edu.step || "01", 128, 116);

    let label = (edu.short || "").toUpperCase();
    let size = 22;
    ctx.font = `bold ${size}px "Courier New", monospace`;
    while (ctx.measureText(label).width > 200 && size > 10) {
      size -= 1;
      ctx.font = `bold ${size}px "Courier New", monospace`;
    }
    ctx.fillStyle = "rgba(255, 214, 168, 0.95)";
    ctx.fillText(label, 128, 170);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  createGlowTexture() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.85)");
    g.addColorStop(0.55, "rgba(255,255,255,0.25)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  /* ---------------------------------- UI ----------------------------------- */

  setupUI() {
    const card = document.createElement("div");
    card.className = "kolkata-edu-card";
    card.innerHTML = `
      <button class="kolkata-edu-close" type="button" aria-label="Close education details">&times;</button>
      <div class="kolkata-edu-head">
        <span class="kolkata-edu-step"></span>
        <span class="kolkata-edu-short"></span>
      </div>
      <h2 class="kolkata-edu-degree"></h2>
      <div class="kolkata-edu-inst"></div>
      <div class="kolkata-edu-meta"></div>
      <p class="kolkata-edu-summary"></p>
      <ul class="kolkata-edu-highlights"></ul>
    `;
    this.root.appendChild(card);

    const nav = document.createElement("div");
    nav.className = "kolkata-slide-nav";
    nav.innerHTML = `
      <button class="kolkata-nav-btn" data-dir="prev" type="button" aria-label="Previous slide">‹</button>
      <div class="kolkata-dots"></div>
      <button class="kolkata-nav-btn" data-dir="next" type="button" aria-label="Next slide">›</button>
    `;
    this.root.appendChild(nav);

    const hint = document.createElement("div");
    hint.className = "kolkata-hint";
    hint.textContent = "Click a numbered bridge marker (01–04) to view education";
    this.root.appendChild(hint);

    this.ui = {
      card,
      nav,
      hint,
      closeBtn: card.querySelector(".kolkata-edu-close"),
      stepEl: card.querySelector(".kolkata-edu-step"),
      shortEl: card.querySelector(".kolkata-edu-short"),
      degreeEl: card.querySelector(".kolkata-edu-degree"),
      instEl: card.querySelector(".kolkata-edu-inst"),
      metaEl: card.querySelector(".kolkata-edu-meta"),
      summaryEl: card.querySelector(".kolkata-edu-summary"),
      highlightsEl: card.querySelector(".kolkata-edu-highlights"),
    };

    this.prevBtn = nav.querySelector('[data-dir="prev"]');
    this.nextBtn = nav.querySelector('[data-dir="next"]');

    const dotsEl = nav.querySelector(".kolkata-dots");
    this.dotEls = EDUCATION.map((_, i) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "kolkata-dot";
      d.setAttribute("aria-label", `Slide ${i + 1}`);
      d.addEventListener("click", () => this.openSlide(i));
      dotsEl.appendChild(d);
      return d;
    });

    this.prevBtn.addEventListener("click", () => this.openSlide(this.slideIndex - 1));
    this.nextBtn.addEventListener("click", () => this.openSlide(this.slideIndex + 1));

    this.ui.closeBtn.addEventListener("click", () => this.closeCard());

    this.updateCard();
  }

  updateCard() {
    const edu = EDUCATION[this.slideIndex] || {};
    const {
      stepEl, shortEl, degreeEl, instEl,
      metaEl, summaryEl, highlightsEl,
    } = this.ui;

    stepEl.textContent = `${edu.step || "0" + (this.slideIndex + 1)} / 0${EDUCATION.length}`;
    shortEl.textContent = edu.short || "";
    degreeEl.textContent = edu.degree || "";
    instEl.textContent = edu.institution || "";

    const metaParts = [];
    if (edu.years) metaParts.push(edu.years);
    if (edu.score) metaParts.push(edu.score);
    if (edu.location) metaParts.push(edu.location);
    metaEl.textContent = metaParts.join("  ·  ");

    summaryEl.textContent = edu.summary || "";

    highlightsEl.innerHTML = "";
    (edu.highlights || []).forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      highlightsEl.appendChild(li);
    });

    this.dotEls.forEach((d, i) => d.classList.toggle("is-active", i === this.slideIndex));
    this.prevBtn.disabled = this.slideIndex <= 0;
    this.nextBtn.disabled = this.slideIndex >= EDUCATION.length - 1;
  }

  openSlide(i) {
    const clamped = Math.max(0, Math.min(EDUCATION.length - 1, i));
    this.slideIndex = clamped;
    this.cardOpen = true;
    this.updateCard();
    this.ui.card.classList.add("is-open");
    this.ui.nav.classList.add("is-open");
  }

  closeCard() {
    this.cardOpen = false;
    this.ui.card.classList.remove("is-open");
    this.ui.nav.classList.remove("is-open");
  }

  /* --------------------------------- INPUT ---------------------------------- */

  setupInput() {
    this.onPointerMove = (e) => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.markers, false);
      const idx = hits.length ? hits[0].object.userData.index : -1;

      if (idx !== this.hoverIndex) {
        this.hoverIndex = idx;
        this.renderer.domElement.style.cursor = idx >= 0 ? "pointer" : "";
      }
    };

    this.onClick = () => {
      if (this.hoverIndex >= 0) {
        // Clicked a numbered circle marker → show card for that slide
        this.openSlide(this.hoverIndex);
      } else if (this.cardOpen) {
        // Clicked empty area → close card
        this.closeCard();
      }
    };

    this.onKeyDown = (e) => {
      if (e.key === "Escape" && this.cardOpen) {
        this.closeCard();
        return;
      }
      if (!this.cardOpen) return;

      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        this.openSlide(this.slideIndex - 1);
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        this.openSlide(this.slideIndex + 1);
      }
    };

    this.onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.reflectionRT.setSize(Math.min(1024, w), Math.min(1024, h));
    };

    this.renderer.domElement.addEventListener("pointermove", this.onPointerMove);
    this.renderer.domElement.addEventListener("click", this.onClick);
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("resize", this.onResize);
  }

  /* ------------------------------- REFLECTION ------------------------------- */

  updateMirrorCamera() {
    const camDir = new THREE.Vector3();
    this.camera.getWorldDirection(camDir);

    this.mirrorCamera.position.set(
      this.camera.position.x,
      -this.camera.position.y,
      this.camera.position.z
    );

    const mirroredTarget = new THREE.Vector3(
      this.camera.position.x + camDir.x * 100,
      -(this.camera.position.y + camDir.y * 100),
      this.camera.position.z + camDir.z * 100
    );

    this.mirrorCamera.up.set(0, 1, 0);
    this.mirrorCamera.lookAt(mirroredTarget);
    this.mirrorCamera.fov = this.camera.fov;
    this.mirrorCamera.aspect = this.camera.aspect;
    this.mirrorCamera.near = this.camera.near;
    this.mirrorCamera.far = this.camera.far;
    this.mirrorCamera.updateProjectionMatrix();
    this.mirrorCamera.updateMatrixWorld();

    const reflMatrix = new THREE.Matrix4().multiplyMatrices(
      this.mirrorCamera.projectionMatrix,
      this.mirrorCamera.matrixWorldInverse
    );
    this.waterMat.uniforms.uReflectionMatrix.value.copy(reflMatrix);
  }

  /* --------------------------------- ANIMATE -------------------------------- */

  animate() {
    this.animateId = requestAnimationFrame(this.animate);

    const now = performance.now() * 0.001;
    const dt = Math.min(0.05, Math.max(0.0001, now - this.lastTime));
    this.lastTime = now;

    // Camera targets the currently selected slide (default 0 = bridge start)
    const target = SLIDES[this.cardOpen ? this.slideIndex : 0] || SLIDES[0];
    const k = 1 - Math.exp(-dt * 3.4);
    this.camX += (target.camX - this.camX) * k;
    this.camLookX += (target.lookX - this.camLookX) * k;

    const bobY = 2.35 + Math.sin(now * 0.55) * 0.06;
    const swayX = Math.sin(now * 0.2) * 0.35;
    this.camera.position.set(this.camX + swayX, bobY, 19.5);
    this.camera.lookAt(this.camLookX + Math.sin(now * 0.16) * 0.35, 6.4, BRIDGE_Z);

    this.skyMat.uniforms.uTime.value = now;
    this.waterMat.uniforms.uTime.value = now;
    this.waterMat.uniforms.uCameraPos.value.copy(this.camera.position);

    // markers pulse / float
    for (let i = 0; i < this.markers.length; i++) {
      const m = this.markers[i];
      const ud = m.userData;
      const active = this.cardOpen && i === this.slideIndex;
      const hovered = i === this.hoverIndex;

      let s = ud.baseScale;
      if (active) s *= 1.14;
      if (hovered) s *= 1.12;
      if (active || hovered) s += Math.sin(now * 3.0 + i) * 0.2;

      m.scale.x += (s - m.scale.x) * 0.16;
      m.scale.y = m.scale.x;
      m.position.y = ud.baseY + Math.sin(now * 1.2 + i * 1.6) * 0.3;
    }

    // Pass 1: reflection (water + markers hidden)
    this.waterMesh.visible = false;
    for (const m of this.markers) m.visible = false;
    this.updateMirrorCamera();
    this.renderer.setRenderTarget(this.reflectionRT);
    this.renderer.clear();
    this.renderer.render(this.scene, this.mirrorCamera);

    // Pass 2: main render
    this.renderer.setRenderTarget(null);
    this.waterMesh.visible = true;
    for (const m of this.markers) m.visible = true;
    this.renderer.render(this.scene, this.camera);
  }

  /* --------------------------------- DISPOSE -------------------------------- */

  dispose() {
    cancelAnimationFrame(this.animateId);

    this.renderer.domElement.removeEventListener("pointermove", this.onPointerMove);
    this.renderer.domElement.removeEventListener("click", this.onClick);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("resize", this.onResize);

    if (this.ui) {
      if (this.ui.card.parentNode) this.ui.card.parentNode.removeChild(this.ui.card);
      if (this.ui.nav.parentNode) this.ui.nav.parentNode.removeChild(this.ui.nav);
      if (this.ui.hint.parentNode) this.ui.hint.parentNode.removeChild(this.ui.hint);
    }

    this.scene.traverse((object) => {
      if (object.isMesh || object.isSprite) {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((m) => {
              if (m.map) m.map.dispose();
              m.dispose();
            });
          } else {
            if (object.material.map) object.material.map.dispose();
            object.material.dispose();
          }
        }
      }
    });

    if (this.reflectionRT) this.reflectionRT.dispose();
    if (this.skyGeo) this.skyGeo.dispose();
    if (this.skyMat) this.skyMat.dispose();
    if (this.waterMat) this.waterMat.dispose();
    if (this.glowTex) this.glowTex.dispose();

    this.renderer.dispose();
    this.container.remove();
  }
}