import * as THREE from "three";
import { EARTH_RADIUS } from "../config/constants";
import earthVertexShader from "../shaders/earth/earth.vert.glsl?raw";
import earthFragmentShader from "../shaders/earth/earth.frag.glsl?raw";
import cloudsVertexShader from "../shaders/earth/clouds.vert.glsl?raw";
import cloudsFragmentShader from "../shaders/earth/clouds.frag.glsl?raw";
import atmosphereVertexShader from "../shaders/earth/atmosphere.vert.glsl?raw";
import atmosphereFragmentShader from "../shaders/earth/atmosphere.frag.glsl?raw";

export class Earth {
    constructor(textures, sunDirection, cameraPosition) {
        this.textures = textures;
        this.group = new THREE.Group();

        this.earthMaterial = new THREE.ShaderMaterial({
            vertexShader: earthVertexShader,
            fragmentShader: earthFragmentShader,
            uniforms: {
                uDayMap: { value: textures.earthColor },
                uNightMap: { value: textures.night },
                uSpecularMap: { value: textures.specular },
                uLandOceanMap: { value: textures.landOcean },
                uTopographyMap: { value: textures.topography },
                uCloudMap: { value: textures.clouds },
                uSunDirection: { value: sunDirection },
                uCameraPosition: { value: cameraPosition },
                uTime: { value: 0 },
                uTopographyStrength: { value: 0.003 },
                uOceanSpecularStrength: { value: 1.2 },
                uNightLightStrength: { value: 2.2 },
                uCloudShadowStrength: { value: 0.55 }
            },
            side: THREE.FrontSide
        });
        this.mesh = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS, 384, 384),
            this.earthMaterial
        );
        this.group.add(this.mesh);

        this.cloudMaterial = new THREE.ShaderMaterial({
            vertexShader: cloudsVertexShader,
            fragmentShader: cloudsFragmentShader,
            uniforms: {
                uCloudMap: { value: textures.clouds },
                uSunDirection: { value: sunDirection },
                uCameraPosition: { value: cameraPosition },
                uTime: { value: 0 }
            },
            transparent: true,
            depthWrite: false,
            side: THREE.FrontSide
        });
        this.clouds = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS * 1.012, 256, 256),
            this.cloudMaterial
        );
        this.group.add(this.clouds);

        this.atmosphereMaterial = new THREE.ShaderMaterial({
            vertexShader: atmosphereVertexShader,
            fragmentShader: atmosphereFragmentShader,
            uniforms: {
                uSunDirection: { value: sunDirection },
                uCameraPosition: { value: cameraPosition }
            },
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.BackSide
        });
        this.atmosphere = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS * 1.035, 256, 256),
            this.atmosphereMaterial
        );
        this.group.add(this.atmosphere);
    }

    update(elapsed) {
        this.clouds.rotation.y = elapsed * 0.003;
        this.earthMaterial.uniforms.uTime.value = elapsed;
        this.cloudMaterial.uniforms.uTime.value = elapsed;
    }

    dispose() {
        [this.mesh, this.clouds, this.atmosphere].forEach((m) => {
            m.geometry.dispose();
            m.material.dispose();
        });
        Object.values(this.textures).forEach((t) => t.dispose());
    }
}