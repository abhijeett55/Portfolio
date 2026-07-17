uniform float uTime;

attribute vec3 aColor;
attribute float aSize;
attribute float aSeed;

varying vec3 vColor;
varying float vTwinkle;

void main() {

    vColor = aColor;

    // Slow per-star flicker, unique phase per star via aSeed
    vTwinkle = 0.75 + 0.25 * sin(uTime * 1.2 + aSeed * 6.2831);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

    gl_PointSize = aSize * (300.0 / -mvPosition.z);

    gl_Position = projectionMatrix * mvPosition;

}