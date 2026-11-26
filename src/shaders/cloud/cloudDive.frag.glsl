precision highp float;
uniform float uProgress; // 0 -> 1 over the 4 seconds
uniform float uOpacity;  // 1 -> 0 at the end (reveals the city)
uniform vec2  uRes;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

  // space-dark blue at the top of the atmosphere -> daytime sky blue
  vec3 col = mix(vec3(0.02, 0.05, 0.15), vec3(0.35, 0.6, 0.9),
                 smoothstep(0.0, 1.0, uProgress));

  const int LAYERS = 6;
  for (int i = 0; i < LAYERS; i++) {
    float z = fract(uProgress * 1.5 + float(i) / float(LAYERS)); // layer depth 0..1
    float scale = mix(6.0, 0.7, z);                               // closer = bigger
    vec2 p = uv * scale + vec2(float(i) * 7.3, -uProgress * 1.5); // flip sign to change drift direction
    float d = fbm(p);
    float c = smoothstep(0.48, 0.78, d);
    float alpha = c * smoothstep(0.0, 0.15, z) * smoothstep(1.0, 0.6, z);
    vec3 cloud = mix(vec3(0.7, 0.76, 0.88), vec3(1.0), d);
    col = mix(col, cloud, alpha * 0.85);
  }

  // soft vignette for speed feel
  col *= 1.0 - 0.35 * smoothstep(0.3, 0.9, length(uv));

  gl_FragColor = vec4(col, uOpacity);
}