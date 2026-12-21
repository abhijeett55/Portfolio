import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*                               GLSL COMET SHADER                            */
/* -------------------------------------------------------------------------- */

const COMET_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const COMET_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uAlpha;
  uniform float uTime;
  uniform float uLayer;      // 0 = dust (curved/warm/sparkle), 1 = ion (straight/cool)
  uniform float uSeed;
  uniform float uHeadUv;
  uniform float uWidth;
  uniform float uHeight;
  uniform float uTailLen;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // World-space coords relative to head center
    vec2 wp = vec2(
      (vUv.x - uHeadUv) * uWidth,
      (vUv.y - 0.5) * uHeight
    );

    float x = wp.x;  // along tail; negative = in front of head
    float y = wp.y;
    float r = length(vec2(x, y));

    // ---------- HEAD / COMA (world-space circular) ----------
    float core   = exp(-pow(r / 0.14, 2.0) * 1.8) * 3.4;
    float corona = exp(-pow(r / 0.34, 2.0) * 1.5) * 1.0;
    float halo   = exp(-pow(r / 0.70, 2.0) * 1.2) * 0.32;

    vec3 coreCol   = vec3(1.00, 0.99, 0.94);
    vec3 coronaCol = vec3(0.72, 0.90, 1.00);
    vec3 haloCol   = vec3(0.28, 0.52, 1.00);

    vec3 headCol = coreCol * core + coronaCol * corona + haloCol * halo;

    // ---------- TAIL ----------
    float x_norm = x / max(uTailLen, 0.001);
    float xn = clamp(x_norm, 0.0, 1.0);

    float tailStart = smoothstep(0.07, 0.20, x_norm);
    float tailFade  = pow(max(1.0 - xn, 0.0), mix(1.40, 1.05, uLayer));

    // Width profile (world units); ion tail is much thinner
    float halfW = mix(0.58, 0.14, pow(xn, 0.72));
    halfW *= mix(1.0, 0.30, uLayer);
    halfW = max(halfW, 0.04);

    // Curvature: dust bends a lot, ion nearly straight
    float curveAmt = mix(0.42, 0.03, uLayer);
    float curve = curveAmt * xn * xn;

    // Temporal wobble
    float wob = sin(xn * 7.0 - uTime * 1.5 + uSeed * 1.3) * 0.055
              * smoothstep(0.15, 1.0, xn)
              * mix(1.0, 0.25, uLayer);

    float ty = y - curve - wob;
    float tn = ty / halfW;

    float tailMask = exp(-tn * tn * 2.2) * tailStart;

    // Filament streaks
    float fil = fbm(vec2(xn * 4.5 - uTime * 0.12, tn * 1.6 + uSeed * 5.0));
    float filMask = 0.72 + 0.5 * fil;

    // Sparkles (dust only)
    float sparkle = 0.0;
    if (uLayer < 0.5) {
      vec2 sUv = vec2(xn * 55.0 + uTime * 0.35, tn * 8.0 + uSeed * 3.0);
      vec2 sid = floor(sUv);
      vec2 sf = fract(sUv);
      float srnd = hash21(sid + uSeed);
      float sdot = 1.0 - smoothstep(0.05, 0.4, length(sf - 0.5));
      float stick = step(0.955, srnd);
      float twinkle = 0.7 + 0.3 * sin(uTime * 5.0 + srnd * 40.0);
      sparkle = stick * sdot * twinkle * smoothstep(0.0, 0.3, xn);
    }

    float tail = tailMask * tailFade * filMask + sparkle * 1.0;

    // Tail colors
    vec3 dustCol = mix(
      vec3(1.00, 0.93, 0.82),
      vec3(0.95, 0.55, 0.28),
      pow(xn, 0.55)
    );
    vec3 ionCol = mix(
      vec3(0.68, 0.88, 1.00),
      vec3(0.20, 0.42, 0.95),
      pow(xn, 0.60)
    );
    vec3 tailCol = mix(dustCol, ionCol, uLayer);

    vec3 col = headCol + tailCol * tail;

    // Soft edge fade (hide plane boundaries)
    float edgeRight = 1.0 - smoothstep(0.92, 1.0, vUv.x);
    float edgeLeft  = smoothstep(0.0, 0.05, vUv.x);
    float edgeY     = 1.0 - smoothstep(0.88, 1.0, abs(vUv.y * 2.0 - 1.0));
    float edgeMask  = edgeRight * edgeLeft * edgeY;

    float alpha = clamp(
      core * 0.85 + corona * 0.70 + halo * 0.35 + tail * 0.72,
      0.0, 1.0
    );
    alpha *= edgeMask * uAlpha;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* -------------------------------------------------------------------------- */
/*                              COMET CONSTRUCTOR                             */
/* -------------------------------------------------------------------------- */

export function createComet({
  startPos = new THREE.Vector3(-9.5, 4.8, -15),
  endPos = new THREE.Vector3(9.5, -3.8, -15),
  appearAt = 15,
  duration = 16,
  fadeIn = 1.5,
  fadeOut = 3.0,
  tailLength = 7.5,
  tailHeight = 3.4,
  headPad = 1.3,
} = {}) {
  const group = new THREE.Group();

  // Plane spans [-headPad, tailLength] in local x (head center at local 0)
  const totalWidth = tailLength + headPad;
  const headUv = headPad / totalWidth;

  function makeTailMesh(layer, seed) {
    const geo = new THREE.PlaneGeometry(totalWidth, tailHeight);
    geo.translate((tailLength - headPad) / 2, 0, 0);

    const mat = new THREE.ShaderMaterial({
      vertexShader: COMET_VERT,
      fragmentShader: COMET_FRAG,
      uniforms: {
        uAlpha: { value: 0 },
        uTime: { value: 0 },
        uLayer: { value: layer },
        uSeed: { value: seed },
        uHeadUv: { value: headUv },
        uWidth: { value: totalWidth },
        uHeight: { value: tailHeight },
        uTailLen: { value: tailLength },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    return new THREE.Mesh(geo, mat);
  }

  const dustTail = makeTailMesh(0, 3.7);
  const ionTail = makeTailMesh(1, 1.2);

  // Slight depth offset so the ion tail sits behind the dust tail
  ionTail.position.z = 0.25;

  // Orient tails opposite travel direction
  const travelDir = new THREE.Vector3().subVectors(endPos, startPos);
  if (travelDir.lengthSq() < 1e-6) travelDir.set(1, 0, 0);
  travelDir.normalize();
  const tailAngle = Math.atan2(-travelDir.y, -travelDir.x);
  dustTail.rotation.z = tailAngle;
  ionTail.rotation.z = tailAngle;

  group.add(dustTail);
  group.add(ionTail);

  group.visible = false;
  group.position.copy(startPos);

  const state = { started: false, done: false };

  group.userData.update = (elapsed) => {
    if (state.done) return;

    if (elapsed < appearAt) {
      group.visible = false;
      return;
    }

    if (!state.started) {
      state.started = true;
      group.visible = true;
    }

    const t = elapsed - appearAt;

    if (t > duration + fadeOut) {
      group.visible = false;
      state.done = true;
      return;
    }

    const k = Math.min(t / duration, 1);
    group.position.lerpVectors(startPos, endPos, k);

    let alpha = 1;
    if (t < fadeIn) alpha = t / fadeIn;
    else if (t > duration) alpha = 1 - (t - duration) / fadeOut;
    alpha = Math.max(0, Math.min(1, alpha));

    dustTail.material.uniforms.uAlpha.value = alpha;
    dustTail.material.uniforms.uTime.value = t;
    ionTail.material.uniforms.uAlpha.value = alpha * 0.9;
    ionTail.material.uniforms.uTime.value = t;
  };

  group.userData.reset = () => {
    state.started = false;
    state.done = false;
    group.visible = false;
    group.position.copy(startPos);
    dustTail.material.uniforms.uAlpha.value = 0;
    dustTail.material.uniforms.uTime.value = 0;
    ionTail.material.uniforms.uAlpha.value = 0;
    ionTail.material.uniforms.uTime.value = 0;
  };

  group.userData.dispose = () => {
    dustTail.geometry.dispose();
    dustTail.material.dispose();
    ionTail.geometry.dispose();
    ionTail.material.dispose();
  };

  return group;
}