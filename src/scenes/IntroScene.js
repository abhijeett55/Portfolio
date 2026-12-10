import * as THREE from "three";
import "../style.css";
import { createStars } from "../components/Star";
import { sounds } from "../utils/SoundManager";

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
        this.stars = createStars();
        this.scene.add(this.stars);
        this.clock = new THREE.Clock();
        this.animationId = null;

        this.cruiseTime = 8;
        this.warpTime = 4;
        this.maxTime = 15;
        this.flashing = false;
        this.whiteStart = null;
        this.flashHold = 0.5;
        // this.flashSoundStart = 0;

        // this.flashSound = new Audio("/sounds/flashnew.mp3");
        // this.flashSound.preload = "auto";
        // this.flashSound.volume = 0.8;
        // this.flashSound.load();
        this.flashEl = document.createElement("div");

        Object.assign(this.flashEl.style, {
            position: "fixed",
            inset: "0",
            background: "#fff",
            opacity: "0",
            pointerEvents: "none",
            zIndex: "9999"
        });

        document.body.appendChild(this.flashEl);
        this.onFinish = null;
        this.canFinish = null;
        this.finished = false;
        this.handleResize = () => this.onResize();
        window.addEventListener("resize", this.handleResize);
    }

    animate = () => {
        this.animationId = requestAnimationFrame(this.animate);
        const t = this.clock.getElapsedTime();
        const uniforms = this.stars.material.uniforms;
        uniforms.uTime.value = t;
        const k = THREE.MathUtils.clamp(
            (t - this.cruiseTime) / this.warpTime,
            0,
            1
        );

        const ease = k * k * (3 - 2 * k);

        uniforms.uSpeed.value = THREE.MathUtils.lerp(1, 40, ease);
        const timeDone = t >= this.cruiseTime + this.warpTime;
        const nextReady = this.canFinish ? this.canFinish() : true;
        const timedOut = t >= this.maxTime;

        if (((timeDone && nextReady) || timedOut) && !this.flashing) {
            this.flashing = true;
            this.playFlashbang();
        }

        // if (this.whiteStart !== null && !this.finished && t - this.whiteStart >= this.flashHold) {
        //     this.finished = true;
        //     if (this.onFinish) {
        //         this.onFinish();
        //     }
        //     this.fadeOutFlash();
        //     return;
        // }
        if (this.whiteStart !== null && !this.finished && t - this.whiteStart >= this.flashHold) {
            this.finished = true;
            
            // 1. Start fading the white screen out FIRST
            this.fadeOutFlash();

            // 2. Then try to load the Earth. If it fails, the white screen still fades.
            try {
                if (this.onFinish) {
                    this.onFinish();
                }
            } catch (error) {
                console.error("Failed to start EarthScene:", error);
            }
            return;
        }
        this.renderer.render(this.scene, this.camera);
    };

    // playFlashbang() {
    //     const sound = this.flashSound;
    //     let fired = false;
    //     const showWhite = () => {
    //         if (fired) return;
    //         fired = true;
    //         this.whiteStart = this.clock.getElapsedTime();
    //         this.flashEl.style.transition = "opacity 0.05s linear";
    //         this.flashEl.style.opacity = "1";
    //     };
    //     sound.addEventListener("playing", showWhite, { once: true });
    //     sound.currentTime = this.flashSoundStart;
    //     sound.play().catch(showWhite);
    //     setTimeout(showWhite, 600);
    // }
    playFlashbang() {
        sounds.play("intro", { volume: 0.8 });
        this.whiteStart = this.clock.getElapsedTime();
        this.flashEl.style.transition = "opacity 0.05s linear";
        this.flashEl.style.opacity = "1";
    }

    fadeOutFlash() {
        this.flashEl.style.transition = "opacity 3s ease-out";
        this.flashEl.style.opacity = "0";
        setTimeout(() => this.flashEl.remove(), 2200); //3200
    }


    start() {
        this.animate();
    }

    stop() {
        cancelAnimationFrame(this.animationId);
    }

    dispose() {
        this.stop();
        window.removeEventListener("resize", this.handleResize);
        if (!this.flashing) {
            this.flashEl.remove();
        }
        this.renderer.dispose();
        this.renderer.domElement.remove();
    }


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