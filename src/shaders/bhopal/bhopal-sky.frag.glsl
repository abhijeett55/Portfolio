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