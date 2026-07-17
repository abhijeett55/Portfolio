import * as THREE from "three";
import vertexShader from "../shaders/stars/vertex.glsl";
import fragmentShader from "../shaders/stars/fragment.glsl";

export function createStarMaterial() {

    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uSpeed: { value: 1 },
            uAlpha: { value: 1 }
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

}