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
