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
        // HTML Elements
        //-------------------------

        this.typeSound = document.getElementById("typeSound");

        this.planetName = "PLANET XYZ";
        this.planetYear = "YEAR 2026";

        //-------------------------
        // Stars
        //-------------------------

        this.stars = createStars();
        this.scene.add(this.stars);

        //-------------------------
        // Caption state
        //-------------------------

        this.captionContainer = null;
        this.captionStarted = false;
        this.captionDone = false;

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
    // Sci-fi style caption: planet name + year,
    // typed letter-by-letter with a sound tick per letter.
    // Positioned bottom-left, like a location caption in
    // a sci-fi film (Star Trek / Interstellar style).
    //---------------------------------------------------

    showCaption({ onComplete } = {}) {

        if (!this.captionContainer) {

            this.captionContainer = document.createElement("div");
            this.captionContainer.className = "planet-caption";

            this.nameLine = document.createElement("div");
            this.nameLine.className = "planet-caption-name";

            this.yearLine = document.createElement("div");
            this.yearLine.className = "planet-caption-year";

            this.captionContainer.appendChild(this.nameLine);
            this.captionContainer.appendChild(this.yearLine);

            document.body.appendChild(this.captionContainer);

        }

        this.captionContainer.classList.add("show");

        // Type the name, then the year, each letter-by-letter
        this.typeLine(this.nameLine, this.planetName, 45, () => {

            this.typeLine(this.yearLine, this.planetYear, 45, () => {

                if (onComplete) {

                    onComplete();

                }

            });

        });

    }

    //---------------------------------------------------
    // Type a single line into a target element,
    // playing the tick sound per character
    //---------------------------------------------------

    typeLine(el, text, speed, onDone) {

        el.textContent = "";

        let i = 0;

        const interval = setInterval(() => {

            el.textContent += text[i];

            if (this.typeSound) {

                this.typeSound.currentTime = 0;
                this.typeSound.play().catch(() => {});

            }

            i++;

            if (i >= text.length) {

                clearInterval(interval);

                if (onDone) {

                    onDone();

                }

            }

        }, speed);

    }

    //---------------------------------------------------
    // Cleanup
    //---------------------------------------------------

    stopCaption() {

        if (this.captionContainer) {

            this.captionContainer.classList.remove("show");
            this.captionContainer.remove();
            this.captionContainer = null;

        }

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
        // Show caption early so the whole intro
        // finishes comfortably under 8s
        //---------------------------------------------------

        if (t >= 2.5 && !this.captionStarted) {

            this.captionStarted = true;

            this.showCaption({

                onComplete: () => {

                    this.captionDone = true;

                }

            });

        }

        //---------------------------------------------------
        // Hard cap: finish at 15s no matter what
        //---------------------------------------------------

        if (t >= 5 && !this.finished) {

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

        this.stopCaption();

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