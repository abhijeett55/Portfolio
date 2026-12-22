import * as THREE from "three";
import MOON_VERT from "../shaders/moon/moon.vert.glsl?raw";
import MOON_FRAG from "../shaders/moon/moon.frag.glsl?raw";

export function createMoon({ sunDirection, position, radius = 0.22 }) {
  const geometry = new THREE.SphereGeometry(radius, 96, 64);

  const material = new THREE.ShaderMaterial({
    vertexShader: MOON_VERT,
    fragmentShader: MOON_FRAG,
    uniforms: {
      uSunDir: { value: sunDirection.clone().normalize() },
      uCameraPos: { value: new THREE.Vector3() },
    },
  });

  const moon = new THREE.Mesh(geometry, material);
  moon.position.copy(position);
  moon.frustumCulled = false;

  moon.userData.update = (cameraPos) => {
    material.uniforms.uCameraPos.value.copy(cameraPos);
  };

  moon.userData.dispose = () => {
    geometry.dispose();
    material.dispose();
  };

  return moon;
}