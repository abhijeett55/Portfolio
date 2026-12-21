import * as THREE from "three";

const MOON_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const MOON_FRAG = /* glsl */ `
  precision highp float;

  uniform vec3 uSunDir;
  uniform vec3 uCameraPos;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash(i + vec3(1.0, 1.0, 1.0));

    float a = mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y);
    float b = mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y);
    return mix(a, b, f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p *= 2.07;
      a *= 0.5;
    }
    return v;
  }

  // Crater field: dark center + bright rim
  float craters(vec3 p) {
    vec3 i = floor(p * 4.0);
    float m = 0.0;
    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        for (int z = -1; z <= 1; z++) {
          vec3 cell = i + vec3(float(x), float(y), float(z));
          vec3 j = vec3(
            hash(cell + 0.1),
            hash(cell + 13.7),
            hash(cell + 27.3)
          ) - 0.5;
          vec3 center = cell + 0.5 + j * 0.6;
          vec3 d = p * 4.0 - center;
          float r = length(d);
          float sz = 0.14 + hash(cell + 5.9) * 0.2;
          float ring = smoothstep(sz, sz * 0.75, r)
                     - smoothstep(sz * 0.75, sz * 0.25, r) * 0.8;
          m = max(m, ring * step(0.62, hash(cell + 11.3)));
        }
      }
    }
    return m;
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCameraPos - vWorldPos);
    vec3 L = normalize(uSunDir);

    vec3 lp = normalize(vLocalPos) * 3.0;

    // Maria (dark basalt plains)
    float maria = fbm(lp * 0.7 + vec3(2.1, 0.7, 4.3));
    maria = smoothstep(0.48, 0.62, maria);

    // Highland roughness + fine grain
    float highland = fbm(lp * 2.5 + vec3(1.3, 5.1, 0.9));
    float fine = fbm(lp * 9.0);

    // Craters
    float cr = craters(lp);

    // Albedo
    vec3 brightHighland = vec3(0.74, 0.73, 0.70);
    vec3 darkMaria = vec3(0.30, 0.31, 0.35);
    vec3 col = mix(brightHighland, darkMaria, maria);

    col *= 0.86 + highland * 0.28;
    col *= 0.94 + (fine - 0.5) * 0.12;
    col += vec3(0.08, 0.08, 0.09) * cr;
    col *= 1.0 - smoothstep(0.0, 0.35, cr) * 0.2;

    // Normal perturbation from height field (craters + highland)
    float eps = 0.06;
    float h0 = fbm(lp * 2.5) + cr * 0.8;
    float hx = fbm((lp + vec3(eps, 0.0, 0.0)) * 2.5)
             + craters(lp + vec3(eps, 0.0, 0.0)) * 0.8;
    float hy = fbm((lp + vec3(0.0, eps, 0.0)) * 2.5)
             + craters(lp + vec3(0.0, eps, 0.0)) * 0.8;
    float hz = fbm((lp + vec3(0.0, 0.0, eps)) * 2.5)
             + craters(lp + vec3(0.0, 0.0, eps)) * 0.8;
    vec3 grad = vec3(hx - h0, hy - h0, hz - h0) / eps;
    vec3 tang = grad - N * dot(grad, N);
    N = normalize(N - tang * 0.18);

    // Lighting
    float ndl = dot(N, L);
    float diffuse = smoothstep(-0.06, 0.30, ndl);

    vec3 ambient = vec3(0.014, 0.018, 0.028);
    vec3 sun = vec3(1.0, 0.96, 0.90);

    vec3 lit = col * (ambient + sun * diffuse * 1.4);

    // Subtle backlit rim
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    lit += vec3(0.28, 0.34, 0.46) * rim * 0.10 * (0.4 + 0.6 * diffuse);

    // Limb darkening
    lit *= 0.85 + 0.15 * max(dot(N, V), 0.0);

    gl_FragColor = vec4(lit, 1.0);
  }
`;

export function createMoon({ sunDirection, position, radius = 0.22 }) {
  const geometry = new THREE.SphereGeometry(radius, 96, 64);

  const material = new THREE.ShaderMaterial({
    vertexShader: MOON_VERT,
    fragmentShader: MOON_FRAG,
    uniforms: {
      uSunDir: { value: sunDirection.clone().normalize() },
      uCameraPos: { value: new THREE.Vector3() },
    },
  });

  const moon = new THREE.Mesh(geometry, material);
  moon.position.copy(position);
  moon.frustumCulled = false;

  moon.userData.update = (cameraPos) => {
    material.uniforms.uCameraPos.value.copy(cameraPos);
  };

  moon.userData.dispose = () => {
    geometry.dispose();
    material.dispose();
  };

  return moon;
}