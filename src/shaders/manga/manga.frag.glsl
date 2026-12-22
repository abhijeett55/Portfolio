  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uResolution;
  uniform vec2  uMouse;
  uniform float uBurst;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = r * p * 2.03 + vec2(3.7, 1.9);
      a *= 0.5;
    }
    return v;
  }

  float wobble(vec2 p) {
    return noise(p * 3.1) * 0.018 + noise(p * 9.7) * 0.006;
  }

  float halftone(vec2 p, float freq, float radius) {
    vec2 q = p * freq;
    q = mat2(0.94, -0.34, 0.34, 0.94) * q;
    float d = length(fract(q) - 0.5);
    float r = clamp(radius, 0.02, 0.48);
    return 1.0 - smoothstep(r - 0.05, r + 0.05, d);
  }

  float hatch(vec2 p, float angle, float freq, float thickness) {
    float s = p.x * cos(angle) + p.y * sin(angle);
    s += wobble(p) * 2.0;
    float f = fract(s * freq);
    float line = 1.0 - smoothstep(thickness - 0.06, thickness + 0.06, abs(f - 0.5) * 2.0);
    float gap = 0.75 + 0.25 * noise(p * 18.0);
    return line * gap;
  }

  float inkLine(float d, float thickness, vec2 p) {
    float t = thickness * (0.75 + 0.5 * noise(p * 12.0));
    return 1.0 - smoothstep(t, t + 0.004, abs(d));
  }

  vec2 sphereUV(vec3 n) {
    return vec2(
      atan(n.z, n.x) / 3.14159265,
      asin(clamp(n.y, -1.0, 1.0)) / 1.5707963
    );
  }

  float earthSurface(vec3 n, float t, out float landMask, out float cloudMask, out float swirlMask) {
    vec2 uv = sphereUV(n);

    vec2 warp = vec2(
      fbm(uv * vec2(2.0, 2.6) + vec2(t * 0.03, 1.7)),
      fbm(uv * vec2(2.0, 2.6) + vec2(5.1, t * 0.025))
    ) - 0.5;

    vec2 cuv = uv * vec2(3.2, 3.8) + warp * 1.8;

    float band = sin(uv.y * 10.0 + warp.x * 4.0 + t * 0.07) * 0.5 + 0.5;

    float c1 = fbm(cuv * 1.6 + vec2(t * 0.04, 0.0));
    float c2 = fbm(cuv * 3.4 - vec2(t * 0.06, 2.2));
    float c3 = fbm(cuv * 6.8 + vec2(1.1, t * 0.03));

    float clouds = c1 * 0.58 + c2 * 0.28 + c3 * 0.14;
    clouds += band * 0.09;

    float l1 = fbm(uv * vec2(2.3, 2.9) + vec2(4.1, 2.3));
    float l2 = fbm(uv * vec2(5.4, 6.1) + vec2(1.2, 8.4));
    float land = smoothstep(0.53, 0.62, l1 * 0.72 + l2 * 0.28);

    float sw = 0.0;
    for (int i = 0; i < 2; i++) {
      vec2 center = (i == 0)
        ? vec2(-0.65 + t * 0.015, 0.30)
        : vec2(0.55 - t * 0.012, -0.22);
      vec2 d = uv - center;
      float r = length(d * vec2(1.0, 1.4));
      float a = atan(d.y, d.x);
      float spiral = sin(a * 3.0 - r * 22.0 + t * 0.15 + float(i) * 2.0) * 0.5 + 0.5;
      float mask = exp(-pow(r / 0.42, 2.0)) * spiral;
      sw = max(sw, mask);
    }

    landMask = land;
    cloudMask = smoothstep(0.45, 0.62, clouds);
    swirlMask = sw;
    return clouds;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    p += uMouse * 0.012;

    vec3 inkBlack = vec3(0.015, 0.015, 0.018);
    vec3 inkWhite = vec3(0.955, 0.945, 0.925);
    vec3 col = inkBlack;

    vec2 earthCenter = vec2(0.0, 0.145) - uMouse * 0.008;
    float earthR = 0.215;
    vec2 ep = (p - earthCenter) / earthR;
    float edist = length(ep);

    {
      vec2 sp = p * 95.0;
      vec2 sid = floor(sp);
      float sr = hash21(sid);
      if (sr > 0.972) {
        vec2 sf = fract(sp) - 0.5;
        float tw = 0.65 + 0.35 * sin(uTime * 2.8 + sr * 60.0);
        float dotS = 1.0 - smoothstep(0.025, 0.085, length(sf));
        float cross =
          (1.0 - smoothstep(0.01, 0.035, abs(sf.x))) * (1.0 - smoothstep(0.10, 0.18, abs(sf.y))) +
          (1.0 - smoothstep(0.01, 0.035, abs(sf.y))) * (1.0 - smoothstep(0.10, 0.18, abs(sf.x)));
        float starVal = (dotS + cross * 0.55 * step(0.986, sr)) * tw;
        col += vec3(0.92, 0.94, 0.96) * starVal * 0.85;
      }
    }

    if (edist > 0.92) {
      float glow = exp(-pow((edist - 1.01) / 0.055, 2.0)) * 0.42;
      float outer = exp(-pow((edist - 1.03) / 0.14, 2.0)) * 0.14;
      col += inkWhite * (glow + outer);
    }

    if (edist < 1.02) {
      float z = sqrt(max(0.0, 1.0 - edist * edist));
      vec3 N = normalize(vec3(ep.x, ep.y, z));

      float rot = uTime * 0.035 + 0.8;
      float cr = cos(rot), sr = sin(rot);
      vec3 rN = vec3(N.x * cr - N.z * sr, N.y, N.x * sr + N.z * cr);

      float landMask, cloudMask, swirlMask;
      earthSurface(rN, uTime, landMask, cloudMask, swirlMask);

      vec3 L = normalize(vec3(-0.35, 0.62, 0.70));
      float ndl = dot(N, L);
      float lit = smoothstep(-0.12, 0.42, ndl);

      float oceanTone = 0.78;
      float landTone = 0.36;
      float baseVal = mix(oceanTone, landTone, landMask);

      float detail = fbm(ep * 14.0 + rN.xy * 6.0);
      baseVal *= 0.88 + 0.24 * detail;

      float cloudShape = clamp(cloudMask + swirlMask * 0.85, 0.0, 1.0);
      cloudShape = smoothstep(0.36, 0.52, cloudShape);

      float val = baseVal;
      val = mix(val, 0.97, cloudShape * (0.55 + 0.45 * lit));

      float cloudInk = fbm(ep * 11.0 + vec2(uTime * 0.05, -uTime * 0.03));
      float cloudCrack = smoothstep(0.60, 0.70, cloudInk) * cloudShape * 0.55;
      val = mix(val, 0.08, cloudCrack);

      float term = smoothstep(0.35, -0.10, ndl) * smoothstep(-0.55, 0.10, ndl);
      float dotSize = mix(0.08, 0.42, clamp(term, 0.0, 1.0));
      float dots = halftone(ep * 7.5, 1.0, dotSize);
      val = mix(val, 0.05, dots * term * 0.8);

      float dark = 1.0 - smoothstep(-0.05, 0.38, ndl);
      float h1 = hatch(ep * 1.2, 0.72, 42.0, 0.36);
      float h2 = hatch(ep * 1.2, -0.72, 42.0, 0.36);
      float crossHatch = max(h1, h2) * dark * 0.82;
      val = mix(val, 0.025, crossHatch);

      float coreDark = 1.0 - smoothstep(-0.55, -0.12, ndl);
      val = mix(val, 0.02, coreDark * 0.96);

      float rimLight = smoothstep(0.86, 1.0, edist) * smoothstep(0.15, 0.6, ndl);
      val = mix(val, 1.0, rimLight * 0.85);

      float contour = smoothstep(0.975, 0.995, edist);
      val = mix(val, 0.02, contour * 0.9);

      float fineDots = halftone(ep * 16.0, 1.0, 0.28) * (1.0 - cloudShape) * lit * 0.18;
      val = mix(val, 0.25, fineDots);

      vec3 earthCol = vec3(val) * inkWhite / 0.955;

      float edge = 1.0 - smoothstep(0.985, 1.012, edist);
      col = mix(col, earthCol, edge);
    }

    for (int i = 0; i < 16; i++) {
      float fi = float(i);
      float seed = hash11(fi * 17.3 + 3.7);
      float spd = 0.008 + seed * 0.012;
      float t = uTime * spd + seed * 5.0;

      vec2 pos = vec2(
        mix(-0.52 * aspect, 0.52 * aspect, fract(seed * 4.1 + t * 0.05)) * 0.9,
        -0.10 + fract(seed * 9.3 + t * 0.06) * 0.42
      );

      vec2 d = p - pos;
      float ang = fi * 2.1 + uTime * (seed - 0.5) * 0.2;
      float ca = cos(ang), sa = sin(ang);
      vec2 rd = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);

      float sz = 0.006 + seed * 0.012;
      float shard = max(abs(rd.x) / (sz * 0.7), abs(rd.y) / (sz * 1.15));
      shard += 0.2 * sin(atan(rd.y, rd.x) * 4.0 + fi);

      float m = 1.0 - smoothstep(0.82, 1.0, shard);
      float rim = smoothstep(0.58, 0.9, shard) * m;
      float outsideEarth = smoothstep(1.02, 1.12, edist);

      col = mix(col, vec3(0.03), m * 0.95 * outsideEarth);
      col += inkWhite * rim * 0.7 * outsideEarth;
    }

    /* -------------------- LUNAR HORIZON + CRATER GROUND ------------------- */
    float hNoise =
      fbm(vec2(p.x * 4.2 + 1.3, 0.7)) * 0.045 +
      fbm(vec2(p.x * 11.0 + 4.1, 2.2)) * 0.018 +
      sin(p.x * 2.4 + 0.4) * 0.022;

    float horizonY = -0.175 + hNoise;
    float groundMask = 1.0 - smoothstep(horizonY - 0.0025, horizonY + 0.0025, p.y);

    if (groundMask > 0.001) {
      float depth = clamp((horizonY - p.y) * 3.6, 0.0, 1.0);

      // Perspective-compressed rock strata
      float persp = 1.0 / (0.28 + depth * 1.25);
      vec2 ruv = vec2(p.x * persp * 1.4, persp * 0.9);

      float strata = fbm(ruv * 2.2 + vec2(0.0, 3.1));
      float ridges = fbm(ruv * vec2(5.0, 9.0) + vec2(2.4, 1.1));
      float cracks = fbm(ruv * vec2(11.0, 18.0) + vec2(5.7, 0.3));

      float rockVal = 0.15 + strata * 0.22;

      // Sunlit horizon crest
      float crest = 1.0 - smoothstep(0.0, 0.05, horizonY - p.y);
      rockVal = mix(rockVal, 0.96, crest * 0.9);

      // Lighter hatch (was too heavy before)
      float hA = hatch(p * vec2(1.0, 2.6), 0.35, 30.0, 0.30);
      float hB = hatch(p * vec2(1.0, 2.6), -0.25, 46.0, 0.28);
      float hatchRock = max(hA, hB) * smoothstep(0.10, 0.55, depth) * 0.38;
      rockVal = mix(rockVal, 0.03, hatchRock);

      // Halftone patches in midtones
      float ht = halftone(vec2(p.x * persp * 1.8, persp * 0.7), 1.0, 0.24 + strata * 0.14);
      rockVal = mix(rockVal, 0.05, ht * smoothstep(0.15, 0.6, depth) * 0.45);

      // Rock crevices
      float crevice = smoothstep(0.54, 0.72, cracks) * smoothstep(0.05, 0.5, depth);
      rockVal = mix(rockVal, 0.015, crevice * 0.85);

      // White ridge highlights
      float peakHi = smoothstep(0.62, 0.82, ridges) * (1.0 - smoothstep(0.0, 0.20, depth));
      rockVal = mix(rockVal, 0.95, peakHi * 0.65);

      /* -------------------------- CRATER FIELD -------------------------- */
      // Moon craters: dark bowl + bright rim, perspective-faded with depth
      vec2 g = vec2(p.x * 3.2, (horizonY - p.y) * 5.6 + 0.75);
      vec2 gid = floor(g);
      float craterBowl = 0.0;
      float craterRim = 0.0;

      for (int cx = -1; cx <= 1; cx++) {
        for (int cy = -1; cy <= 1; cy++) {
          vec2 cell = gid + vec2(float(cx), float(cy));
          float rnd = hash21(cell + 17.3);
          if (rnd > 0.42) {
            vec2 center = cell + 0.5 + (vec2(hash21(cell + 3.1), hash21(cell + 9.7)) - 0.5) * 0.6;
            float rr = length(g - center);
            float sz = 0.12 + rnd * 0.22;

            float bowl = 1.0 - smoothstep(sz * 0.55, sz, rr);
            float rim = smoothstep(sz * 0.72, sz * 0.92, rr)
                      * (1.0 - smoothstep(sz * 0.95, sz * 1.25, rr));

            craterBowl = max(craterBowl, bowl);
            craterRim = max(craterRim, rim);
          }
        }
      }

      float cFade = smoothstep(0.02, 0.26, depth);
      rockVal = mix(rockVal, 0.02, craterBowl * cFade * 0.9);
      rockVal = mix(rockVal, 0.97, craterRim * cFade * 0.75);

      // Horizon ink contour
      float horizonContour = inkLine(p.y - horizonY, 0.0055, p);
      rockVal = mix(rockVal, 0.01, horizonContour * 0.85);

      vec3 rockCol = vec3(rockVal) * inkWhite / 0.955;
      col = mix(col, rockCol, groundMask);
    }

    /* -------------------- BILLOWING WHITE MANGA DUST --------------------- */
    {
      vec2 cp1 = (p - vec2(-0.40 * aspect, -0.15)) * vec2(2.7, 2.3);
      float n1 = fbm(cp1 * 2.4 + vec2(0.0, -uTime * 0.04));
      float d1 = length(cp1 * vec2(0.95, 1.35)) + n1 * 0.55;
      float m1 = 1.0 - smoothstep(0.45, 0.62, d1);
      float o1 = smoothstep(0.36, 0.46, d1) * (1.0 - smoothstep(0.50, 0.62, d1));

      float aboveGround = smoothstep(horizonY - 0.02, horizonY + 0.05, p.y);

      col = mix(col, inkBlack, o1 * 0.75 * aboveGround);
      col = mix(col, inkWhite, m1 * 0.9 * aboveGround);

      vec2 cp2 = (p - vec2(0.42 * aspect, -0.20)) * vec2(3.1, 2.6);
      float n2 = fbm(cp2 * 2.7 + vec2(3.1, uTime * 0.03));
      float d2 = length(cp2 * vec2(1.0, 1.25)) + n2 * 0.52;
      float m2 = 1.0 - smoothstep(0.42, 0.58, d2);
      float o2 = smoothstep(0.34, 0.43, d2) * (1.0 - smoothstep(0.47, 0.58, d2));

      float aboveGround2 = smoothstep(horizonY - 0.02, horizonY + 0.04, p.y);
      col = mix(col, inkBlack, o2 * 0.7 * aboveGround2);
      col = mix(col, inkWhite, m2 * 0.85 * aboveGround2);
    }

    float grain = hash21(uv * uResolution * 0.6 + fract(uTime) * 11.0) - 0.5;
    col += vec3(grain * 0.03);

    col += inkWhite * uBurst * 0.18 * (1.0 - length((uv - 0.5) * vec2(aspect, 1.0)));

    gl_FragColor = vec4(col, 1.0);
  }