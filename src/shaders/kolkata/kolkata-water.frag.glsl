precision highp float;

uniform sampler2D uReflectionTex;
uniform float uTime;
uniform vec3 uCameraPos;
uniform vec3 uFogColor;

varying vec3 vWorldPos;
varying vec4 vReflectionCoord;

float hash(vec2 p) {
    return fract(
        sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123
    );
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
        mix(
            hash(i + vec2(0.0, 0.0)),
            hash(i + vec2(1.0, 0.0)),
            u.x
        ),
        mix(
            hash(i + vec2(0.0, 1.0)),
            hash(i + vec2(1.0, 1.0)),
            u.x
        ),
        u.y
    );
}

vec3 computeNormal(vec2 xz, float dist) {
    float t = uTime * 0.6;

    vec2 p1 = vec2(
        xz.x * 0.35,
        xz.y * 1.6
    ) + vec2(t * 0.10, t * 0.22);

    vec2 p2 = vec2(
        xz.x * 1.1,
        xz.y * 3.8
    ) + vec2(-t * 0.16, t * 0.30);

    float h1 = noise(p1);
    float h2 = noise(p2);

    float eps = 0.18;

    float h1x = noise(p1 + vec2(eps, 0.0));
    float h1z = noise(p1 + vec2(0.0, eps));

    float h2x = noise(p2 + vec2(eps, 0.0));
    float h2z = noise(p2 + vec2(0.0, eps));

    float fade = 1.0 / (1.0 + dist * 0.03);

    float dx = (h1x - h1) * 0.5
             + (h2x - h2) * 0.4 * fade;

    float dz = (h1z - h1) * 0.9
             + (h2z - h2) * 0.5 * fade;

    dz += cos(
        xz.y * 0.5 - uTime * 0.8 + xz.x * 0.1
    ) * 0.03;

    float strength = mix(
        0.5,
        0.18,
        clamp(dist / 90.0, 0.0, 1.0)
    );

    return normalize(
        vec3(
            -dx * strength,
            1.0,
            -dz * strength * 1.6
        )
    );
}

void main() {
    vec3 V = normalize(uCameraPos - vWorldPos);

    float dist = length(uCameraPos - vWorldPos);

    vec3 N = computeNormal(vWorldPos.xz, dist);

    vec2 ndc = vReflectionCoord.xy / vReflectionCoord.w;
    vec2 baseUV = ndc * 0.5 + 0.5;

    float att = 1.0 / (1.0 + dist * 0.03);

    vec2 distort = vec2(
        N.x * 0.10,
        N.z * 0.26
    ) * att;

    vec3 refl = vec3(0.0);
    float wsum = 0.0;

    const int TAPS = 12;

    for (int i = 0; i < TAPS; i++) {
        float fi = float(i) / float(TAPS - 1);

        float off = (fi - 0.5) * 0.5 * att;

        float jitterX = (
            noise(
                vec2(
                    vWorldPos.x * 0.55 + fi * 17.0,
                    vWorldPos.z * 0.5 + uTime * 0.9
                )
            ) - 0.5
        ) * 0.05 * att;

        vec2 suv = clamp(
            baseUV + distort + vec2(jitterX, off),
            vec2(0.002),
            vec2(0.998)
        );

        float w = exp(-pow((fi - 0.5) * 2.4, 2.0));

        refl += texture2D(uReflectionTex, suv).rgb * w;
        wsum += w;
    }

    refl /= wsum;

    float warmLum = max(refl.r - refl.b * 0.4, 0.0);

    refl += vec3(1.0, 0.55, 0.18)
          * warmLum * 0.25 * att;

    float fres = pow(
        1.0 - max(dot(V, N), 0.0),
        3.2
    );

    fres = mix(0.35, 0.96, fres);

    vec3 deepWater = vec3(0.016, 0.015, 0.022);

    vec3 col = mix(deepWater, refl, fres);

    float shim = 0.85 + 0.3 * noise(
        vec2(
            vWorldPos.x * 1.2,
            vWorldPos.z * 2.4 - uTime * 1.2
        )
    );

    col *= mix(1.0, shim, 0.5 * fres);

    col = mix(
        col,
        uFogColor,
        smoothstep(120.0, 320.0, dist) * 0.8
    );

    gl_FragColor = vec4(col, 1.0);
}
