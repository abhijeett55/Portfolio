import * as THREE from "three";
import "../style.css";
import { createStars } from "../components/Star";

export class IntroScene {

    constructor() {

        this.scene = new THREE.Scene();

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        this.camera.position.z = 5;

        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        this.renderer.setClearColor(0x000000);

        document.body.appendChild(this.renderer.domElement);

        //-------------------------
        // Stars
        //-------------------------

        this.stars = createStars();
        this.scene.add(this.stars);

        //-------------------------
        // Clock
        //-------------------------

        this.clock = new THREE.Clock();

        this.animationId = null;

        // Callback (main.js can assign this)
        this.onFinish = null;
        this.finished = false;

        window.addEventListener("resize", () => this.onResize());

    }

    //---------------------------------------------------
    // Animation
    //---------------------------------------------------

    animate = () => {

        this.animationId = requestAnimationFrame(this.animate);

        const t = this.clock.getElapsedTime();

        this.stars.material.uniforms.uTime.value = t;

        if (t < 3) {

            this.stars.material.uniforms.uSpeed.value = 1;

        } else {

            this.stars.material.uniforms.uSpeed.value =
                THREE.MathUtils.lerp(
                    this.stars.material.uniforms.uSpeed.value,
                    40,
                    0.05
                );

        }

        //---------------------------------------------------
        // Hard cap: finish at 5s no matter what
        //---------------------------------------------------

        if (t >= 6 && !this.finished) {

            this.finished = true;

            if (this.onFinish) {

                this.onFinish();

            }

        }

        this.renderer.render(this.scene, this.camera);

    }

    //---------------------------------------------------
    // Start
    //---------------------------------------------------

    start() {

        this.animate();

    }

    //---------------------------------------------------
    // Stop
    //---------------------------------------------------

    stop() {

        cancelAnimationFrame(this.animationId);

    }

    //---------------------------------------------------
    // Dispose
    //---------------------------------------------------

    dispose() {

        this.stop();

        this.renderer.dispose();
        this.renderer.domElement.remove();

    }

    //---------------------------------------------------
    // Resize
    //---------------------------------------------------

    onResize() {

        this.camera.aspect =
            window.innerWidth / window.innerHeight;

        this.camera.updateProjectionMatrix();

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }

}