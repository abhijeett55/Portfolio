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
