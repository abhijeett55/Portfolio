import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";

export function loadEarth(scene, onLoaded) {

    const loader = new GLTFLoader();

    loader.load(

        "/models/Earth.glb",

        (gltf) => {

            const earth = gltf.scene;

            // Print model information
            console.log("Earth Loaded");
            console.log(earth);
            earth.traverse((child) => {
                console.log(child);

                if (child.isMesh) {
                    console.log("Mesh Found:", child.name);

                    child.material.side = THREE.DoubleSide;
                    child.material = new THREE.MeshNormalMaterial();

                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });

            // Enable shadows and double-sided materials
            earth.traverse((child) => {

                if (child.isMesh) {

                    child.castShadow = true;
                    child.receiveShadow = true;

                    child.material.side = THREE.DoubleSide;

                }

            });

            // Compute size
            const box = new THREE.Box3().setFromObject(earth);

            const size = new THREE.Vector3();
            box.getSize(size);

            const center = new THREE.Vector3();
            box.getCenter(center);

            console.log("Size:", size);
            console.log("Center:", center);

            // Move to origin
            earth.position.sub(center);

            // Scale automatically
            const maxAxis = Math.max(size.x, size.y, size.z);

            if (maxAxis > 0) {

                earth.scale.multiplyScalar(4 / maxAxis);

            }

            scene.add(earth);

            if (onLoaded) {

                onLoaded(earth);

            }

        },

        (xhr) => {

            if (xhr.total) {

                console.log(
                    Math.round((xhr.loaded / xhr.total) * 100) + "% loaded"
                );

            }

        },

        (error) => {

            console.error("GLB Error:", error);

        }

    );

}