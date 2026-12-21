precision highp float;

varying vec3 vWorldDir;
uniform float uTime;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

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

    vec3 col = mix(
        colHor,
        colMid,
        smoothstep(0.0, 0.30, max(h, 0.0))
    );

    col = mix(
        col,
        colTop,
        smoothstep(0.28, 0.85, max(h, 0.0))
    );

    float glow = exp(-pow((h - 0.015) * 10.0, 2.0))
               * exp(-pow(dir.x * 1.1, 2.0));

    col = mix(col, colWarm, glow * 0.55);

    if (h > 0.005) {
        vec2 uv = dir.xz / (h + 0.22);
        float drift = uTime * 0.004;

        float c1 = fbm(
            uv * vec2(0.6, 1.3) + vec2(drift, 0.0)
        );

        float c2 = fbm(
            uv * vec2(1.7, 2.9) + vec2(-drift * 0.5, 3.3)
        );

        float cloud = smoothstep(
            0.38,
            0.82,
            c1 * 0.62 + c2 * 0.38
        );

        cloud *= smoothstep(0.005, 0.12, h)
               * (1.0 - smoothstep(0.55, 0.92, h));

        vec3 cloudDark = vec3(0.12, 0.09, 0.15);
        vec3 cloudLit = vec3(0.36, 0.28, 0.33);

        float lit = 1.0 - smoothstep(0.0, 0.32, h);

        col = mix(
            col,
            mix(cloudDark, cloudLit, lit * 0.8),
            cloud * 0.72
        );
    }

    col = mix(
        col,
        colHor,
        exp(-abs(h) * 14.0) * 0.5
    );

    gl_FragColor = vec4(col, 1.0);
}
