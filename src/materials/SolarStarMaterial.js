import * as THREE from "three";
import vertexShader from "../shaders/stars/solarvertex.glsl";
import fragmentShader from "../shaders/stars/solarfragment.glsl";

export function createSolarStarMaterial() {

    return new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 }
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

}