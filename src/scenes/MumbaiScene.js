// src/scenes/MumbaiScene.js
import * as THREE from "three";
import { sounds } from "../utils/SoundManager";

/* -------------------------------------------------------------------------- */
/*                              GLSL SKY SHADER                               */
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
  uniform float uFlash;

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

    vec3 topCol   = vec3(0.36, 0.41, 0.46);
    vec3 midCol   = vec3(0.56, 0.60, 0.64);
    vec3 hazL     = vec3(0.70, 0.74, 0.77);
    vec3 hazR     = vec3(0.96, 0.82, 0.62);
    vec3 warmGlow = vec3(1.00, 0.85, 0.60);

    float rightness = smoothstep(-0.85, 0.95, dir.x);
    vec3 horizonCol = mix(hazL, hazR, rightness);

    vec3 col = mix(horizonCol, midCol, smoothstep(0.0, 0.28, max(h, 0.0)));
    col = mix(col, topCol, smoothstep(0.22, 0.85, max(h, 0.0)));

    float glow = exp(-pow((h - 0.05) * 8.0, 2.0)) * smoothstep(0.05, 0.9, dir.x);
    col = mix(col, warmGlow, glow * 0.7);

    if (h > 0.004) {
      vec2 uv = dir.xz / (h + 0.24);
      float drift = uTime * 0.005;
      float c1 = fbm(uv * vec2(0.75, 1.35) + vec2(drift, 0.0));
      float c2 = fbm(uv * vec2(1.9, 3.1) + vec2(-drift * 0.55, 4.2));
      float cloud = smoothstep(0.36, 0.80, c1 * 0.62 + c2 * 0.38);
      cloud *= smoothstep(0.005, 0.14, h) * (1.0 - smoothstep(0.60, 0.95, h));

      vec3 cloudDark = vec3(0.36, 0.39, 0.43);
      vec3 cloudLit = mix(vec3(0.60, 0.58, 0.55), vec3(0.92, 0.76, 0.56), rightness);
      float litFactor = clamp((0.35 - h * 0.9) / 0.35, 0.0, 1.0);
      vec3 cloudCol = mix(cloudDark, cloudLit, litFactor * 0.8);
      col = mix(col, cloudCol, cloud * 0.82);
    }

    col = mix(col, horizonCol, exp(-abs(h) * 14.0) * 0.55);
    col += uFlash * vec3(0.55, 0.60, 0.72) * (0.35 + 0.65 * smoothstep(-0.05, 0.4, h));

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* -------------------------------------------------------------------------- */
/*                       GLSL POURING RAIN OVERLAY SHADER                     */
/* -------------------------------------------------------------------------- */

const RAIN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const RAIN_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uFlash;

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

  float streak(vec2 uv, float t, float density, float speed, float slant, float thickness, float len, float seed) {
    vec2 p = vec2(uv.x + uv.y * slant, uv.y);
    p *= vec2(density, density * 0.34);
    p.x += seed * 37.0;
    p.y += t * speed;
    vec2 id = floor(p);
    vec2 f = fract(p);
    float rnd = hash(id + vec2(seed * 13.1));
    float rnd2 = hash(id + vec2(7.7 + seed * 3.3));
    float active = step(0.74, rnd);
    float cx = 0.2 + 0.6 * rnd2;
    float dx = abs(f.x - cx);
    float line = 1.0 - smoothstep(0.0, thickness, dx);
    float tail = smoothstep(0.0, 0.1, f.y) * (1.0 - smoothstep(len, len + 0.28, f.y));
    return active * line * tail * (0.45 + 0.55 * rnd);
  }

  float splash(vec2 uv, float t, float density, float seed) {
    float groundMask = smoothstep(0.72, 0.98, uv.y);
    vec2 p = uv * vec2(density, density * 2.6);
    p.x += seed * 13.0;
    vec2 id = floor(p);
    vec2 f = fract(p);
    float rnd = hash(id + vec2(seed * 5.3));
    float active = step(0.82, rnd);
    float life = fract(t * 1.6 + rnd * 9.0);
    vec2 center = vec2(0.5, 0.25);
    float d = length((f - center) * vec2(1.0, 0.45));
    float ring = 1.0 - smoothstep(0.0, 0.038, abs(d - life * 0.34));
    ring *= (1.0 - life);
    return active * ring * groundMask;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Denser + thicker pouring rain
    float r1 = streak(uv, uTime, 70.0, 16.0, 0.24, 0.036, 0.54, 1.0);
    float r2 = streak(uv, uTime, 110.0, 23.0, 0.27, 0.027, 0.42, 2.0);
    float r3 = streak(uv, uTime, 170.0, 31.0, 0.30, 0.018, 0.34, 3.0);
    float rain = r1 * 0.58 + r2 * 0.47 + r3 * 0.34;

    float splashes = splash(uv, uTime, 28.0, 4.0) + splash(uv, uTime, 44.0, 9.0);

    float mist = noise(vec2(uv.x * 3.0 + uTime * 0.05, uv.y * 5.0));
    float mistTop = smoothstep(0.45, 0.95, uv.y);
    float mistBot = 1.0 - smoothstep(0.0, 0.15, uv.y);
    mist = mist * mistTop * 0.25 + mist * mistBot * 0.08;

    float rightBias = smoothstep(-0.15, 0.85, (uv.x - 0.5) * aspect * 0.5 + 0.5);
    vec3 rainCool = vec3(0.62, 0.72, 0.84);
    vec3 rainWarm = vec3(0.92, 0.82, 0.66);
    vec3 rainCol = mix(rainCool, rainWarm, rightBias);

    float alpha = clamp(rain * 0.6 + splashes * 0.52 + mist * 0.35 + uFlash * 0.15, 0.0, 0.92);
    vec3 col = rainCol * rain + vec3(0.68, 0.78, 0.9) * splashes + vec3(0.25, 0.30, 0.35) * mist;
    col += uFlash * vec3(0.6, 0.66, 0.8) * 0.3;

    gl_FragColor = vec4(col, alpha);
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

function createBuildingTexture({ base, win, lit, litChance = 0.14, rows = 10, cols = 6, glass = false }) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 512, 2 + Math.random() * 8, 4 + Math.random() * 26);
  }

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "rgba(0,0,0,0.14)");
  grad.addColorStop(0.12, "rgba(0,0,0,0)");
  grad.addColorStop(0.85, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(0,0,0,0.20)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  const marginX = 14, marginY = 12;
  const cellW = (256 - marginX * 2) / cols;
  const cellH = (512 - marginY * 2) / rows;
  const winW = cellW * (glass ? 0.82 : 0.58);
  const winH = cellH * (glass ? 0.78 : 0.55);

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = marginX + col * cellW + (cellW - winW) * 0.5;
      const y = marginY + r * cellH + (cellH - winH) * 0.5;
      const isLit = Math.random() < litChance;
      ctx.fillStyle = isLit ? lit : win;
      ctx.fillRect(x, y, winW, winH);

      if (glass || Math.random() < 0.4) {
        ctx.fillStyle = "rgba(200,220,235,0.12)";
        ctx.beginPath();
        ctx.moveTo(x, y + winH);
        ctx.lineTo(x + winW, y);
        ctx.lineTo(x + winW, y + winH * 0.35);
        ctx.lineTo(x + winW * 0.35, y + winH);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(0,0,0,0.4)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x, y, winW, winH);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function buildBatchGeometry(list, roof = false) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vBase = 0;

  const tmpV = new THREE.Vector3();
  const tmpN = new THREE.Vector3();

  for (const b of list) {
    const { x, z, w, h, d, rotY = 0 } = b;
    const m = new THREE.Matrix4();
    m.makeRotationY(rotY);
    m.setPosition(x, h / 2, z);

    const hw = w / 2, hd = d / 2, hh = h / 2;
    const uW = w / 12, uD = d / 12, vH = h / 30;

    const pushQuad = (p0, p1, p2, p3, nx, ny, nz, uv0, uv1, uv2, uv3) => {
      const pts = [p0, p1, p2, p3];
      const uvsQ = [uv0, uv1, uv2, uv3];
      tmpN.set(nx, ny, nz).transformDirection(m);
      for (let i = 0; i < 4; i++) {
        tmpV.copy(pts[i]).applyMatrix4(m);
        positions.push(tmpV.x, tmpV.y, tmpV.z);
        normals.push(tmpN.x, tmpN.y, tmpN.z);
        uvs.push(uvsQ[i][0], uvsQ[i][1]);
      }
      indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
      vBase += 4;
    };

    if (!roof) {
      pushQuad(
        new THREE.Vector3(-hw, -hh, hd), new THREE.Vector3(hw, -hh, hd),
        new THREE.Vector3(hw, hh, hd), new THREE.Vector3(-hw, hh, hd),
        0, 0, 1,
        [0, 0], [uW, 0], [uW, vH], [0, vH]
      );
      pushQuad(
        new THREE.Vector3(hw, -hh, -hd), new THREE.Vector3(-hw, -hh, -hd),
        new THREE.Vector3(-hw, hh, -hd), new THREE.Vector3(hw, hh, -hd),
        0, 0, -1,
        [0, 0], [uW, 0], [uW, vH], [0, vH]
      );
      pushQuad(
        new THREE.Vector3(hw, -hh, hd), new THREE.Vector3(hw, -hh, -hd),
        new THREE.Vector3(hw, hh, -hd), new THREE.Vector3(hw, hh, hd),
        1, 0, 0,
        [0, 0], [uD, 0], [uD, vH], [0, vH]
      );
      pushQuad(
        new THREE.Vector3(-hw, -hh, -hd), new THREE.Vector3(-hw, -hh, hd),
        new THREE.Vector3(-hw, hh, hd), new THREE.Vector3(-hw, hh, -hd),
        -1, 0, 0,
        [0, 0], [uD, 0], [uD, vH], [0, vH]
      );
    } else {
      pushQuad(
        new THREE.Vector3(-hw, hh, hd), new THREE.Vector3(hw, hh, hd),
        new THREE.Vector3(hw, hh, -hd), new THREE.Vector3(-hw, hh, -hd),
        0, 1, 0,
        [0, 0], [1, 0], [1, 1], [0, 1]
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function createWaterNormalMap(size = 128) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const img = ctx.createImageData(size, size);

  const rnd = mulberry32(7);
  const grid = 16;
  const heights = new Float32Array((grid + 1) * (grid + 1));
  for (let i = 0; i < heights.length; i++) heights[i] = rnd();

  const sample = (u, v) => {
    const gx = u * grid, gy = v * grid;
    const x0 = Math.floor(gx) % grid, y0 = Math.floor(gy) % grid;
    const x1 = (x0 + 1) % grid, y1 = (y0 + 1) % grid;
    const fx = gx - Math.floor(gx), fy = gy - Math.floor(gy);
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const h00 = heights[y0 * (grid + 1) + x0];
    const h10 = heights[y0 * (grid + 1) + x1];
    const h01 = heights[y1 * (grid + 1) + x0];
    const h11 = heights[y1 * (grid + 1) + x1];
    return (h00 * (1 - sx) + h10 * sx) * (1 - sy) + (h01 * (1 - sx) + h11 * sx) * sy;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const e = 2 / size;
      const hL = sample((u - e + 1) % 1, v);
      const hR = sample((u + e) % 1, v);
      const hD = sample(u, (v - e + 1) % 1);
      const hU = sample(u, (v + e) % 1);
      const dx = (hR - hL) * 2.0;
      const dy = (hU - hD) * 2.0;
      const nx = -dx, ny = -dy, nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
      img.data[idx + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/* -------------------------------------------------------------------------- */
/*                               MUMBAI SCENE                                 */
/* -------------------------------------------------------------------------- */

export class MumbaiScene {
  constructor(parentElement, onBack) {
    this.container = document.createElement("div");
    this.container.className = "mumbai-3d-container";
    parentElement.appendChild(this.container);

    // CSS blur helper layer (tilt-shift / rooftop focus)
    const blurLayer = document.createElement("div");
    blurLayer.className = "mumbai-tilt-blur";
    this.container.appendChild(blurLayer);

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);

    /* --------------------- Main 3D City Renderer --------------------- */
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x8a949c);
    this.scene.fog = new THREE.FogExp2(0xa8b0b6, 0.0052);

    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 1200);
    this.camera.position.set(0, 24, 30);
    this.camera.lookAt(-2, 16, -25);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(dpr);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.className = "mumbai-city-canvas";
    this.container.appendChild(this.renderer.domElement);

    /* --------------------- GLSL Rain Overlay Renderer --------------------- */
    this.rainRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.rainRenderer.setSize(w, h);
    this.rainRenderer.setPixelRatio(dpr);
    this.rainRenderer.setClearColor(0x000000, 0);
    this.rainRenderer.domElement.className = "mumbai-rain-canvas";
    this.container.appendChild(this.rainRenderer.domElement);

    this.rainScene = new THREE.Scene();
    this.rainCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.rainMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(w * dpr, h * dpr) },
        uFlash: { value: 0 },
      },
      vertexShader: RAIN_VERT,
      fragmentShader: RAIN_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const rainQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.rainMat);
    rainQuad.frustumCulled = false;
    this.rainScene.add(rainQuad);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.flash = 0;
    this.nextFlash = 4 + Math.random() * 6;

    this.droplets = [];
    this.bursts = [];
    this.particles = [];
    this.cars = [];

    try {
      sounds.load("splash", "/sounds/splash.mp3");
    } catch (e) {}

    this.techList = [
      "Java 17/21", "JavaScript", "TypeScript", "Python", "SQL", "React", "Angular", "HTML5", "CSS3",
      "RxJS", "Angular Material", "Bootstrap", "Monaco Editor", "Spring Boot", "Spring MVC",
      "Spring Security", "Spring Data JPA", "JPA", "Hibernate", "FastAPI", "SQLAlchemy", "RESTful APIs",
      "GraphQL", "JWT", "OAuth2", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Apache Kafka",
      "Event-Driven Architecture", "Asynchronous Processing", "JUnit 5", "Mockito", "Postman",
      "Integration Testing", "Regression Testing", "Docker", "Docker Compose", "Jenkins",
      "GitHub Actions", "CI/CD", "AWS", "Linux", "Git", "GitHub", "Maven", "Flyway", "Alembic",
      "MinIO", "Microservices", "Multi-Tenant Architecture", "Role-Based Access Control",
      "API Gateway", "System Design", "High-Level Design", "Low-Level Design", "Design Patterns",
      "SOLID Principles", "Object-Oriented Programming", "Data Structures & Algorithms", "DBMS",
      "Database Design", "Three.js", "OpenGL", "WebGL", "GLSL", "GSAP", "GSAP ScrollTrigger",
      "Vite", "Web Audio API"
    ];

    this.initLights();
    this.createSky();
    this.createSea();
    this.createGround();
    this.createCity();
    this.createTemple();
    this.createForeground();
    this.createCars();
    this.createRainDrops();
    this.setupInteraction(onBack);

    this.animate = this.animate.bind(this);
    this.lastTime = performance.now() * 0.001;
    this.animateId = requestAnimationFrame(this.animate);
  }

  initLights() {
    this.scene.add(new THREE.HemisphereLight(0xc2ced8, 0x3a3834, 1.25));

    const sun = new THREE.DirectionalLight(0xffd09a, 2.0);
    sun.position.set(80, 50, -40);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(0xb4c8dc, 0.75);
    fill.position.set(-30, 25, 40);
    this.scene.add(fill);

    const camLight = new THREE.DirectionalLight(0xc8daf0, 0.65);
    camLight.position.set(0, 20, 40);
    this.scene.add(camLight);
  }

  createSky() {
    this.skyGeo = new THREE.SphereGeometry(700, 48, 32);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: { uTime: { value: 0 }, uFlash: { value: 0 } },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    const sky = new THREE.Mesh(this.skyGeo, this.skyMat);
    sky.frustumCulled = false;
    this.scene.add(sky);
  }

  createSea() {
    this.waterNormalTex = createWaterNormalMap();
    this.waterNormalTex.repeat.set(26, 26);

    const geo = new THREE.PlaneGeometry(1200, 1200);
    geo.rotateX(-Math.PI / 2);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x6c7d88,
      roughness: 0.22,
      metalness: 0.25,
      normalMap: this.waterNormalTex,
      normalScale: new THREE.Vector2(0.45, 0.45),
    });

    const sea = new THREE.Mesh(geo, mat);
    sea.position.y = 0.0;
    this.scene.add(sea);
  }

  createGround() {
    const shoreX = (z) => -54.8 - 0.26 * z;
    const zMin = -260, zMax = 90;
    const segs = 44;
    const xMax = 300;

    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= segs; i++) {
      const z = zMin + (zMax - zMin) * (i / segs);
      const sx = shoreX(z);
      positions.push(sx, 0.02, z);
      positions.push(xMax, 0.02, z);
      uvs.push(0, (i / segs) * 8);
      uvs.push(1, (i / segs) * 8);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, c, b, b, c, d);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: 0x3a4234,
      roughness: 0.58,
      metalness: 0.06,
    });

    this.scene.add(new THREE.Mesh(geo, mat));
  }

  createCity() {
    const rnd = mulberry32(987654321);
    const shoreX = (z) => -54.8 - 0.26 * z;
    const roadX = (z) => 16 - 0.2 * z;

    const types = [
      { key: "cream",  base: "#ddd5c3", win: "#2b3138", lit: "#ffd08a", litChance: 0.14, rows: 10, cols: 6, glass: false },
      { key: "white",  base: "#eceae2", win: "#2e3339", lit: "#ffd69a", litChance: 0.12, rows: 10, cols: 6, glass: false },
      { key: "grey",   base: "#a8b0b5", win: "#22272c", lit: "#ffc57a", litChance: 0.16, rows: 10, cols: 6, glass: false },
      { key: "brown",  base: "#6b5645", win: "#1e1915", lit: "#ffbe73", litChance: 0.10, rows: 12, cols: 5, glass: false },
      { key: "glass",  base: "#3d637c", win: "#172634", lit: "#9fd4ff", litChance: 0.20, rows: 12, cols: 6, glass: true  },
      { key: "office", base: "#8794a0", win: "#1c262e", lit: "#ffd08a", litChance: 0.20, rows: 11, cols: 7, glass: false },
    ];

    const lists = types.map(() => []);

    const addBuilding = (typeIdx, x, z, w, h, d, rotY = 0) => {
      if (x < shoreX(z) + 4) return;
      if (Math.abs(x - roadX(z)) < 6 && z > -115 && z < 26) return;
      lists[typeIdx].push({ x, z, w, h, d, rotY });
    };

    const towerSpots = [
      { t: 3, x: -13,  z: -70, w: 7,   h: 46, d: 7   },
      { t: 3, x: -6.5, z: -70, w: 7,   h: 46, d: 7   },
      { t: 4, x: 11,   z: -82, w: 6.5, h: 52, d: 6.5 },
      { t: 4, x: -25,  z: -84, w: 8,   h: 38, d: 8   },
      { t: 5, x: 3,    z: -64, w: 8,   h: 30, d: 8   },
      { t: 5, x: -21,  z: -58, w: 9,   h: 28, d: 9   },
      { t: 1, x: 22,   z: -88, w: 9,   h: 36, d: 9   },
      { t: 0, x: 28,   z: -70, w: 9,   h: 26, d: 9   },
      { t: 2, x: -32,  z: -66, w: 9,   h: 24, d: 9   },
    ];
    towerSpots.forEach((s) => addBuilding(s.t, s.x, s.z, s.w, s.h, s.d));

    for (let gz = -140; gz <= -8; gz += 11) {
      for (let gx = -52; gx <= 82; gx += 10) {
        const x = gx + (rnd() - 0.5) * 5;
        const z = gz + (rnd() - 0.5) * 5;
        if (rnd() < 0.16) continue;
        if (x < shoreX(z) + 5) continue;
        if (Math.abs(x - roadX(z)) < 6.5) continue;

        let tooClose = false;
        for (const s of towerSpots) {
          if (Math.abs(x - s.x) < (s.w + 8) * 0.5 && Math.abs(z - s.z) < (s.d + 8) * 0.5) {
            tooClose = true;
            break;
          }
        }
        if (tooClose) continue;

        let h;
        if (z > -28) h = 7 + rnd() * 10;
        else if (z > -72) h = 12 + rnd() * 16;
        else h = 14 + rnd() * 22;

        const w = 6 + rnd() * 6;
        const d = 6 + rnd() * 6;
        const r = rnd();
        let typeIdx;
        if (r < 0.34) typeIdx = 0;
        else if (r < 0.60) typeIdx = 1;
        else if (r < 0.78) typeIdx = 2;
        else if (r < 0.90) typeIdx = 5;
        else typeIdx = 4;

        addBuilding(typeIdx, x, z, w, h, d, (rnd() - 0.5) * 0.2);
      }
    }

    for (let gz = -4; gz <= 20; gz += 9) {
      for (let gx = -44; gx <= 66; gx += 11) {
        const x = gx + (rnd() - 0.5) * 4;
        const z = gz + (rnd() - 0.5) * 4;
        if (Math.abs(x + 2) < 13 && z > -2) continue;
        if (x > -26 && x < -8 && z > -6 && z < 10) continue;
        if (Math.abs(x - roadX(z)) < 6) continue;
        if (rnd() < 0.2) continue;

        const h = 11 + rnd() * 9;
        const w = 6 + rnd() * 5;
        const d = 6 + rnd() * 5;
        const r = rnd();
        const typeIdx = r < 0.4 ? 0 : (r < 0.7 ? 1 : 2);
        addBuilding(typeIdx, x, z, w, h, d, (rnd() - 0.5) * 0.15);
      }
    }

    const farList = [];
    for (let gx = 0; gx <= 210; gx += 9) {
      const x = gx + (rnd() - 0.5) * 5;
      const z = -150 - rnd() * 32;
      const h = 8 + rnd() * 14;
      const w = 7 + rnd() * 8;
      const d = 7 + rnd() * 8;
      farList.push({ x, z, w, h, d, rotY: 0 });
    }

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x4a4d50,
      roughness: 0.92,
      metalness: 0.02,
    });

    types.forEach((t, idx) => {
      const list = lists[idx];
      if (!list.length) return;

      const tex = createBuildingTexture(t);
      const sideMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: t.glass ? 0.22 : 0.68,
        metalness: t.glass ? 0.55 : 0.06,
      });

      const sideGeo = buildBatchGeometry(list, false);
      const sideMesh = new THREE.Mesh(sideGeo, sideMat);
      sideMesh.frustumCulled = false;
      this.scene.add(sideMesh);

      const roofGeo = buildBatchGeometry(list, true);
      const roofMesh = new THREE.Mesh(roofGeo, roofMat);
      roofMesh.frustumCulled = false;
      this.scene.add(roofMesh);
    });

    if (farList.length) {
      const farMat = new THREE.MeshStandardMaterial({ color: 0x596066, roughness: 0.95 });
      const farGeo = buildBatchGeometry(farList, false);
      const farMesh = new THREE.Mesh(farGeo, farMat);
      farMesh.frustumCulled = false;
      this.scene.add(farMesh);

      const farRoofGeo = buildBatchGeometry(farList, true);
      const farRoof = new THREE.Mesh(farRoofGeo, roofMat);
      farRoof.frustumCulled = false;
      this.scene.add(farRoof);
    }

    const treeGeo = new THREE.SphereGeometry(1, 7, 5);
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x22331d, roughness: 1.0 });
    const treeCount = 320;
    const trees = new THREE.InstancedMesh(treeGeo, treeMat, treeCount);
    const dummy = new THREE.Object3D();

    let ti = 0, tries = 0;
    while (ti < treeCount && tries < 3000) {
      tries++;
      const x = -42 + rnd() * 160;
      const z = -120 + rnd() * 135;
      if (x < shoreX(z) + 6) continue;
      if (Math.abs(x - roadX(z)) < 4.5 && z > -115 && z < 26) continue;

      const patch = Math.sin(x * 0.11 + 3.1) * Math.cos(z * 0.13 + 1.7);
      if (patch < -0.12 && rnd() < 0.7) continue;

      const s = 1.5 + rnd() * 2.6;
      dummy.position.set(x, 1.0 + s * 0.55, z);
      dummy.scale.set(s, s * 0.62, s);
      dummy.rotation.y = rnd() * Math.PI;
      dummy.updateMatrix();
      trees.setMatrixAt(ti, dummy.matrix);
      ti++;
    }
    trees.count = ti;
    trees.instanceMatrix.needsUpdate = true;
    trees.frustumCulled = false;
    this.scene.add(trees);

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 132),
      new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.32, metalness: 0.2 })
    );
    road.geometry.rotateX(-Math.PI / 2);
    road.rotation.y = Math.atan2(24, -120);
    road.position.set(24, 0.05, -40);
    this.scene.add(road);
  }

  createTemple() {
    const g = new THREE.Group();

    const creamMat = new THREE.MeshStandardMaterial({ color: 0xe2d4ae, roughness: 0.8 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd6a22c,
      metalness: 0.85,
      roughness: 0.26,
      emissive: 0x4a3006,
      emissiveIntensity: 0.35,
    });

    const steps = [
      { w: 10, h: 1.2, d: 10, y: 0.6 },
      { w: 8.0, h: 1.2, d: 8.0, y: 1.8 },
      { w: 6.2, h: 1.2, d: 6.2, y: 3.0 },
    ];
    steps.forEach((s) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d), creamMat);
      m.position.y = s.y;
      g.add(m);
    });

    const tiers = [
      { w: 4.0, h: 1.15, y: 4.15 },
      { w: 3.2, h: 1.15, y: 5.25 },
      { w: 2.4, h: 1.15, y: 6.35 },
      { w: 1.6, h: 1.0, y: 7.4 },
    ];
    tiers.forEach((t) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.w), goldMat);
      m.position.y = t.y;
      g.add(m);
    });

    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), goldMat);
    dome.scale.set(1, 1.15, 1);
    dome.position.y = 8.2;
    g.add(dome);

    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.95, 6), goldMat);
    finial.position.y = 9.35;
    g.add(finial);

    const finialBall = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 6), goldMat);
    finialBall.position.y = 9.9;
    g.add(finialBall);

    g.position.set(-20, 0, 0);
    g.rotation.y = 0.25;
    this.scene.add(g);
  }

  createForeground() {
    const fgTex = createBuildingTexture({
      base: "#e3dccb",
      win: "#2c3238",
      lit: "#ffd28e",
      litChance: 0.18,
      rows: 11,
      cols: 5,
      glass: false,
    });
    const fgMat = new THREE.MeshStandardMaterial({ map: fgTex, roughness: 0.72, metalness: 0.05 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x4a4d50, roughness: 0.92 });

    const leftBld = new THREE.Mesh(new THREE.BoxGeometry(11, 34, 11), fgMat);
    leftBld.position.set(-24, 12, 13);
    leftBld.rotation.y = 0.18;
    this.scene.add(leftBld);

    const leftRoof = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.5, 11.2), roofMat);
    leftRoof.position.set(-24, 29.2, 13);
    leftRoof.rotation.y = 0.18;
    this.scene.add(leftRoof);

    const rightBld = new THREE.Mesh(new THREE.BoxGeometry(10, 30, 10), fgMat);
    rightBld.position.set(24, 10, 14);
    rightBld.rotation.y = -0.15;
    this.scene.add(rightBld);

    const rightRoof = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.5, 10.2), roofMat);
    rightRoof.position.set(24, 25.2, 14);
    rightRoof.rotation.y = -0.15;
    this.scene.add(rightRoof);

    const concrete = new THREE.MeshStandardMaterial({
      color: 0x252a30,
      roughness: 0.35,
      metalness: 0.2,
    });
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(120, 1.4, 1.6), concrete);
    ledge.position.set(0, 11.4, 15);
    this.scene.add(ledge);
  }

  createCars() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.65)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);

    for (let i = 0; i < 16; i++) {
      const goingAway = Math.random() < 0.5;
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: goingAway ? 0xff4a2a : 0xfff2d8,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.scale.set(goingAway ? 1.4 : 1.7, goingAway ? 0.95 : 1.15, 1);
      this.scene.add(sp);

      this.cars.push({
        sprite: sp,
        s: Math.random(),
        dir: goingAway ? 1 : -1,
        speed: 0.03 + Math.random() * 0.035,
        lane: goingAway ? 1.7 : -1.7,
      });
    }
  }

  updateCars(dt) {
    for (const car of this.cars) {
      car.s += car.dir * car.speed * dt;
      if (car.s > 1.05) car.s = -0.05;
      if (car.s < -0.05) car.s = 1.05;

      const s = car.s;
      const px = 12 + 24 * s;
      const pz = 20 - 120 * s;
      car.sprite.position.set(px + car.lane * 0.98, 0.9, pz + car.lane * 0.196);
    }
  }

  /* -------------------- BIGGER TEARDROP GEOMETRY -------------------- */

  createTeardropGeometry() {
    const R = 0.56;
    const geometry = new THREE.SphereGeometry(R, 20, 20);
    const pos = geometry.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);
      const z = pos.getZ(i);

      if (y > 0) {
        const f = Math.pow(y / R, 1.15);
        pos.setX(i, x * (1 - f));
        pos.setZ(i, z * (1 - f));
        pos.setY(i, y * 2.4);
      } else {
        pos.setY(i, y * 1.12);
      }
    }
    geometry.computeVertexNormals();
    return geometry;
  }

  createTextTexture(text) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(20, 120, 190, 0.9)";
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#eaf7ff";
    ctx.strokeStyle = "rgba(6, 24, 38, 0.85)";
    ctx.lineWidth = 5;

    if (text.length > 10) {
      ctx.font = 'bold 24px "Courier New", monospace';
      const mid = Math.ceil(text.length / 2);
      ctx.strokeText(text.substring(0, mid), 128, 108);
      ctx.fillText(text.substring(0, mid), 128, 108);
      ctx.strokeText(text.substring(mid), 128, 152);
      ctx.fillText(text.substring(mid), 128, 152);
    } else {
      ctx.font = 'bold 30px "Courier New", monospace';
      ctx.strokeText(text, 128, 128);
      ctx.fillText(text, 128, 128);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  /* -------------------- MORE + BIGGER RAIN DROPS -------------------- */

  createRainDrops() {
    const dropCount = 64;
    const dropGeometry = this.createTeardropGeometry();

    for (let i = 0; i < dropCount; i++) {
      const tech = this.techList[Math.floor(Math.random() * this.techList.length)];

      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x8fd0ff,
        roughness: 0.05,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.82,
        emissive: 0x2a7fb8,
        emissiveIntensity: 0.42,
      });

      const drop = new THREE.Mesh(dropGeometry, mat);

      const spriteMat = new THREE.SpriteMaterial({
        map: this.createTextTexture(tech),
        transparent: true,
        depthWrite: false,
      });
      const textSprite = new THREE.Sprite(spriteMat);
      textSprite.scale.set(4.2, 4.2, 1);
      textSprite.position.y = -0.22;
      drop.add(textSprite);

      drop.position.set(
        -24 + Math.random() * 48,
        8 + Math.random() * 34,
        -24 + Math.random() * 32
      );

      drop.userData = {
        speed: 5.5 + Math.random() * 6.0,
        originalTech: tech,
        isBurst: false,
        swayPhase: Math.random() * Math.PI * 2,
      };

      this.droplets.push(drop);
      this.scene.add(drop);
    }
  }

  setupInteraction(onBack) {
    this.onPointerDown = (event) => {
      if (event.target !== this.renderer.domElement) return;

      this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const intersects = this.raycaster.intersectObjects(this.droplets, true);

      if (intersects.length > 0) {
        let hitObject = intersects[0].object;
        while (hitObject && !hitObject.userData.originalTech) {
          hitObject = hitObject.parent;
        }
        if (hitObject && !hitObject.userData.isBurst) {
          this.triggerBurst(hitObject, event.clientX, event.clientY);
        }
      }
    };

    this.onWindowResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);

      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(w, h);
      this.rainRenderer.setSize(w, h);
      this.rainMat.uniforms.uResolution.value.set(w * dpr, h * dpr);
    };

    window.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("resize", this.onWindowResize);
  }

  /* -------------------- POP WITHOUT POPUP TEXT -------------------- */

  triggerBurst(drop, screenX, screenY) {
    if (!drop || !drop.userData || !drop.userData.originalTech) return;

    drop.userData.isBurst = true;
    drop.visible = false;

    const randomVolume = 0.3 + Math.random() * 0.3;
    try {
      const played = sounds.play("splash", { volume: randomVolume });
      if (!played) sounds.play("dive", { volume: 0.2 });
    } catch (e) {}

    const burstText = document.createElement("div");
    burstText.className = "cyber-burst-text";
    burstText.innerText = drop.userData.originalTech;
    burstText.style.left = `${screenX}px`;
    burstText.style.top = `${screenY}px`;
    document.body.appendChild(burstText);
    setTimeout(() => burstText.remove(), 1200);

    const splashGeo = new THREE.RingGeometry(0.2, 0.9, 36);
    const splashMat = new THREE.MeshBasicMaterial({
      color: 0xbfe8ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
    });
    const splash = new THREE.Mesh(splashGeo, splashMat);
    splash.position.copy(drop.position);
    splash.lookAt(this.camera.position);
    this.scene.add(splash);
    this.bursts.push({ mesh: splash, life: 1 });

    for (let i = 0; i < 14; i++) {
      const particleGeo = new THREE.SphereGeometry(0.15, 8, 8);
      const particleMat = new THREE.MeshBasicMaterial({ color: 0x8fd0ff });
      const particle = new THREE.Mesh(particleGeo, particleMat);
      particle.position.copy(drop.position);

      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.75,
        (Math.random() - 0.5) * 0.75,
        (Math.random() - 0.5) * 0.75
      );

      this.particles.push({ mesh: particle, velocity, life: 1 });
      this.scene.add(particle);
    }

    setTimeout(() => {
      const newTech = this.techList[Math.floor(Math.random() * this.techList.length)];
      const spr = drop.children[0];
      if (spr && spr.material) {
        if (spr.material.map) spr.material.map.dispose();
        spr.material.map = this.createTextTexture(newTech);
        spr.material.needsUpdate = true;
      }
      drop.userData.originalTech = newTech;
      drop.position.y = 40 + Math.random() * 10;
      drop.position.x = -24 + Math.random() * 48;
      drop.position.z = -24 + Math.random() * 32;
      drop.visible = true;
      drop.userData.isBurst = false;
    }, 600);
  }

  animate() {
    this.animateId = requestAnimationFrame(this.animate);

    const now = performance.now() * 0.001;
    const dt = Math.min(0.05, Math.max(0.0001, now - this.lastTime));
    this.lastTime = now;

    if (now > this.nextFlash) {
      this.flash = 1;
      this.nextFlash = now + 6 + Math.random() * 9;
    }
    this.flash *= Math.pow(0.015, dt);
    const flash = this.flash;

    this.camera.position.set(
      Math.sin(now * 0.15) * 0.6,
      24 + Math.sin(now * 0.22) * 0.3,
      30
    );
    this.camera.lookAt(-2 + Math.sin(now * 0.11) * 0.5, 16, -25);

    this.skyMat.uniforms.uTime.value = now;
    this.skyMat.uniforms.uFlash.value = flash;

    this.rainMat.uniforms.uTime.value = now;
    this.rainMat.uniforms.uFlash.value = flash;

    if (this.waterNormalTex) {
      this.waterNormalTex.offset.x += dt * 0.008;
      this.waterNormalTex.offset.y += dt * 0.012;
    }

    this.updateCars(dt);

    this.droplets.forEach((drop) => {
      if (drop.userData.isBurst) return;
      const ud = drop.userData;

      drop.rotation.y += dt * 0.8;
      drop.rotation.z = Math.sin(now * 1.3 + ud.swayPhase) * 0.08;

      drop.position.y -= ud.speed * dt;
      drop.position.x += Math.sin(now * 1.1 + ud.swayPhase) * 0.5 * dt;

      if (drop.position.y < 4) {
        drop.position.y = 40 + Math.random() * 10;
        drop.position.x = -24 + Math.random() * 48;

        const newTech = this.techList[Math.floor(Math.random() * this.techList.length)];
        const spr = drop.children[0];
        if (spr && spr.material) {
          if (spr.material.map) spr.material.map.dispose();
          spr.material.map = this.createTextTexture(newTech);
          spr.material.needsUpdate = true;
        }
        ud.originalTech = newTech;
      }
    });

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const burst = this.bursts[i];
      burst.life -= 0.04;
      burst.mesh.scale.multiplyScalar(1.15);
      burst.mesh.material.opacity = burst.life;

      if (burst.life <= 0) {
        this.scene.remove(burst.mesh);
        burst.mesh.geometry.dispose();
        burst.mesh.material.dispose();
        this.bursts.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= 0.03;
      p.velocity.y -= 0.02;
      p.mesh.position.add(p.velocity);
      p.mesh.scale.setScalar(Math.max(0.001, p.life));

      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
      }
    }

    // Direct render of city (no render target)
    this.renderer.render(this.scene, this.camera);

    // Transparent GLSL rain overlay
    this.rainRenderer.render(this.rainScene, this.rainCamera);
  }

  dispose() {
    cancelAnimationFrame(this.animateId);

    window.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("resize", this.onWindowResize);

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

    if (this.skyGeo) this.skyGeo.dispose();
    if (this.skyMat) this.skyMat.dispose();
    if (this.rainMat) this.rainMat.dispose();

    this.renderer.dispose();
    this.rainRenderer.dispose();
    this.container.remove();
  }
}