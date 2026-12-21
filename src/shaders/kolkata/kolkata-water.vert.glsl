uniform mat4 uReflectionMatrix;

varying vec3 vWorldPos;
varying vec4 vReflectionCoord;

void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);

    vWorldPos = worldPos.xyz;
    vReflectionCoord = uReflectionMatrix * worldPos;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
}
