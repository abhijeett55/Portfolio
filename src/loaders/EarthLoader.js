import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";

export function loadEarth(scene, onLoaded) {

    const loader = new GLTFLoader();

    loader.load(
        "/models/Earth.glb",

        (gltf) => {

            const earth = gltf.scene;

            console.log("Earth Loaded", earth);

            earth.traverse((child) => {

                if (child.isMesh) {

                    console.log("Mesh:", child.name);

                    child.castShadow = true;
                    child.receiveShadow = true;

                    if (child.material) {
                        child.material.side = THREE.DoubleSide;
                    }

                }

            });

            earth.position.set(0, 0, 0);

            scene.add(earth);

            if (onLoaded) {
                onLoaded(earth);
            }

        },

        (xhr) => {

            if (xhr.total) {

                console.log(
                    Math.round(xhr.loaded / xhr.total * 100) + "% loaded"
                );

            }

        },

        (err) => {

            console.error(err);

        }

    );

}