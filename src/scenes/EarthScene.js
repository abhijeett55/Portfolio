import * as THREE from "three";
import "../style.css";

import { loadEarth } from "../loaders/EarthLoader";
import { createStars } from "../components/SolarStar";

export class EarthScene {

    constructor() {

        //
        // Scene
        //
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);

        //
        // Camera
        //
        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        this.camera.position.set(0, 0, 8);

        //
        // Renderer
        //
        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setPixelRatio(window.devicePixelRatio);

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        this.renderer.setClearColor(0x000000);

        document.body.appendChild(this.renderer.domElement);

        //
        // Lights
        //
        const ambient = new THREE.AmbientLight(
            0xffffff,
            2
        );

        this.scene.add(ambient);

        const sun = new THREE.DirectionalLight(
            0xffffff,
            5
        );

        sun.position.set(
            10,
            10,
            10
        );

        this.scene.add(sun);

        //
        // Axes Helper
        //
        // this.scene.add(
        //     new THREE.AxesHelper(5)
        // );

        //
        // Stars
        //
        this.stars = createStars();

        this.scene.add(
            this.stars
        );

        //
        // Earth
        //
        this.earth = null;

        loadEarth(
            this.scene,
            (earth) => {

                console.log("Earth Added");

                this.earth = earth;

                //
                // Force position
                //
                this.earth.position.set(
                    0,
                    0,
                    0
                );

                //
                // Force scale
                //
                this.earth.scale.set(
                    2,
                    2,
                    2
                );

                console.log(
                    this.earth.position
                );

            }
        );

        //
        // Clock
        //
        this.clock = new THREE.Clock();

        this.animationId = null;

        //
        // Resize
        //
        window.addEventListener(
            "resize",
            this.onResize
        );

    }

    animate = () => {

        this.animationId =
            requestAnimationFrame(
                this.animate
            );

        const elapsed =
            this.clock.getElapsedTime();

        //
        // Rotate stars
        //
        this.stars.rotation.y +=
            0.0002;

        //
        // Rotate earth
        //
        if (this.earth) {

            this.earth.rotation.y +=
                0.003;

        }

        //
        // Camera movement
        //
        this.camera.position.x =
            Math.sin(elapsed * 0.15) * 0.4;

        this.camera.position.y =
            Math.sin(elapsed * 0.10) * 0.2;

        //
        // Always look at origin
        //
        this.camera.lookAt(
            0,
            0,
            0
        );

        //
        // Render
        //
        
        this.renderer.render(
            this.scene,
            this.camera
        );

    }

    start() {

        console.log(
            "EarthScene Started"
        );

        this.animate();

    }

    stop() {

        cancelAnimationFrame(
            this.animationId
        );

    }

    dispose() {

        this.stop();

        this.renderer.dispose();

        this.renderer.domElement.remove();

    }

    onResize = () => {

        this.camera.aspect =
            window.innerWidth /
            window.innerHeight;

        this.camera.updateProjectionMatrix();

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    };

}