uniform float uTime;
uniform float uSpeed;

attribute vec3 aColor;
attribute float aSize;
attribute float aSeed;

varying vec3 vColor;
varying float vTwinkle;
varying float vStretch;

void main() {

    vec3 pos = position;
    pos.z += mod(uTime * uSpeed * 25.0 + position.z + 200.0, 400.0) - 200.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Gentle per-star brightness flicker, unique phase via aSeed
    vTwinkle = 0.7 + 0.3 * sin(uTime * 2.0 + aSeed * 10.0);

    vColor = aColor;

    // 0 at rest, 1 at full warp — used to elongate the sprite
    vStretch = clamp(uSpeed / 40.0, 0.0, 1.0);

    gl_PointSize = (6.0 + uSpeed * 0.2) * aSize * (300.0 / -mvPosition.z);

    gl_Position = projectionMatrix * mvPosition;

}