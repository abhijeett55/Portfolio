uniform float uAlpha;

varying vec3 vColor;
varying float vTwinkle;
varying float vStretch;

void main() {

    vec2 uv = gl_PointCoord - vec2(0.5);

    // Squash vertically as speed increases — fakes a warp streak
    // (approximation: true radial streaks would need per-star
    // billboard orientation toward screen center, this is the
    // cheap version and reads well at speed)
    uv.y *= mix(1.0, 0.3, vStretch);

    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d);

    gl_FragColor = vec4(vColor * vTwinkle, alpha * uAlpha);

}