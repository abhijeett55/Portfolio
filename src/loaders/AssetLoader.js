import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const loader = new GLTFLoader();

let earthModel = null;

export function preloadEarth() {

    return new Promise((resolve, reject) => {

        loader.load(

            "/models/Earth.glb",

            (gltf) => {

                earthModel = gltf.scene;

                console.log("Earth Preloaded");

                resolve();

            },

            undefined,

            reject

        );

    });

}

export function getEarth() {

    return earthModel.clone(true);

}