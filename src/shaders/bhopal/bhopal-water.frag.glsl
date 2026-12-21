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