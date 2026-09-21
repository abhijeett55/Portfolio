uniform sampler2D uTopographyMap;
uniform float uTopographyStrength;

varying vec3 vWorldPosition;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vHeight;

void main()
{
    float height = texture2D(uTopographyMap, uv).r;
    float elevation = height - 0.5;
    vHeight = elevation;
    vec3 displaced = position + normal * elevation * uTopographyStrength;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}