import * as THREE from "three";
import "./EarthScene.css";
import { CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { createStars } from "../components/SolarSystemStar";
import { Caption } from "../components/Caption";
import { LoadingScreen } from "../components/LoadingScreen";
import { loadEarthTextures } from "../components/EarthTextures";
import { Earth } from "../components/Earth";
import { Hotspots } from "../components/Hotspots";
import { CloudDescentScene } from "./CloudDescentScene";
import { DiveController } from "./DiveController";
import { sounds } from "../config/SoundManager";
import { LOCATIONS, FOCUS_LON } from "../config/constants";

import { Mumbai } from "../pages/Mumbai";
import { Kolkata } from "../pages/Kolkata";
import { Bhopal } from "../pages/Bhopal";
import { MoonPage } from "../pages/MoonPage";
import { createMoon } from "../components/Moon";
import { createComet } from "../components/Comet";

export class EarthScene {

    constructor() {
        this.started = false;
        this.animationId = null;
        this.clock = new THREE.Clock();

        this.activeCityPage = null;
        this.moonPageActive = false;

        // Timers for smooth transitions
        this.captionTimer = null;
        this.captionDelayTimer = null;
        this.pageDisposeTimer = null;
        this.pauseTimer = null;

        this.moonRaycaster = new THREE.Raycaster();
        this.moonPointer = new THREE.Vector2();

        this.createRenderers();
        this.createCamera();

        this.caption = new Caption();
        this.loading = new LoadingScreen();
        this.cloudDive = new CloudDescentScene(this.renderer);

        // Full-screen cloud/white flash mask for entry into cities / Moon
        this.fadeEl = document.createElement("div");
        this.fadeEl.className = "earth-dive-fade";
        document.body.appendChild(this.fadeEl);

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        this.stars = createStars();
        this.scene.add(this.stars);

        const sunDirection = new THREE.Vector3(4.0, 1.5, 4.0).normalize();

        this.moon = createMoon({
            sunDirection,
            position: new THREE.Vector3(-1.90, 0.95, 0.45),
            radius: 0.42,
        });
        this.scene.add(this.moon);

        this.comet = createComet({
            startPos: new THREE.Vector3(-9.5, 4.8, -15),
            endPos: new THREE.Vector3(9.5, -3.8, -15),
            appearAt: 15,
            duration: 16,
        });
        this.scene.add(this.comet);

        this.cometElapsed = 0;
        this._prevFrameMs = 0;

        const textures = loadEarthTextures(this.loading, this.renderer);
        this.earth = new Earth(textures, sunDirection, this.camera.position);
        this.earth.group.rotation.y = THREE.MathUtils.degToRad(-20);
        this.targetRotation = THREE.MathUtils.degToRad(-90 - FOCUS_LON);
        this.scene.add(this.earth.group);

        this.hotspots = new Hotspots(this.camera, this.renderer.domElement);
        this.earth.group.add(this.hotspots.group);

        this.dive = new DiveController({
            camera: this.camera,
            earthGroup: this.earth.group,
            onArrive: (city) => {
                sounds.stop("dive");

                if (city === "Mumbai") {
                    this.activeCityPage = new Mumbai(() => this.leaveCity());
                } else if (city === "Kolkata") {
                    this.activeCityPage = new Kolkata(() => this.leaveCity());
                } else if (city === "Bhopal") {
                    this.activeCityPage = new Bhopal(() => this.leaveCity());
                }

                if (this.activeCityPage) {
                    this.activeCityPage.show();
                }

                // Fade the white/cloud flash out over the city page
                this.fadeEl.style.transition = "opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1)";
                this.fadeEl.style.opacity = "0";

                clearTimeout(this.pauseTimer);
                this.pauseTimer = setTimeout(() => {
                    if (this.dive.active) this.stop();
                }, 1050);
            }
        });

        window.addEventListener("resize", this.onResize);
        window.addEventListener("pointermove", this.onPointerMove);
        window.addEventListener("click", this.onClick);
        window.addEventListener("keydown", this.onKeyDown);
    }

    get ready() {
        return this.loading.ready;
    }

    /* ------------------------- CAPTION (3s auto-hide) ------------------------ */

    showEarthCaption() {
        this.caption.show("PRESENT DAY", "PLANET EARTH");
        clearTimeout(this.captionTimer);
        this.captionTimer = setTimeout(() => {
            this.caption?.hide();
            this.captionTimer = null;
        }, 3000);
    }

    hideEarthCaption() {
        clearTimeout(this.captionTimer);
        clearTimeout(this.captionDelayTimer);
        this.captionTimer = null;
        this.captionDelayTimer = null;
        this.caption.hide();
    }

    createRenderers() {
        this.labelRenderer = new CSS2DRenderer();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
        const el = this.labelRenderer.domElement;
        el.style.position = "absolute";
        el.style.top = "0px";
        el.style.pointerEvents = "none";
        document.body.appendChild(el);

        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: "high-performance"
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.15;
        document.body.appendChild(this.renderer.domElement);
    }

    createCamera() {
        this.camera = new THREE.PerspectiveCamera(
            35, window.innerWidth / window.innerHeight, 0.01, 1000
        );
        this.camera.position.set(0, 0, 9);
        this.targetCameraZ = 3.2;
    }

    // ---------- input ----------
    get inputLocked() {
        return !this.started || this.dive.active || !this.ready || this.moonPageActive;
    }

    pickMoon(event) {
        if (event.target !== this.renderer.domElement) return false;

        const rect = this.renderer.domElement.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return false;

        this.moonPointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.moonPointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.moonRaycaster.setFromCamera(this.moonPointer, this.camera);
        return this.moonRaycaster.intersectObject(this.moon, false).length > 0;
    }

    onPointerMove = (event) => {
        if (this.inputLocked) return;

        if (this.pickMoon(event)) {
            this.hotspots.setHover(null);
            this.renderer.domElement.style.cursor = "pointer";
            return;
        }

        this.renderer.domElement.style.cursor = "";
        this.hotspots.setHover(this.hotspots.pick(event));
    };

    onClick = (event) => {
        if (this.inputLocked) return;
        if (event.target !== this.renderer.domElement) return;

        if (this.pickMoon(event)) {
            this.openMoon();
            return;
        }

        const city = this.hotspots.pick(event);
        if (city) this.startDive(city);
    };

    onKeyDown = (e) => {
        if (e.key !== "Escape") return;

        if (this.moonPageActive) {
            this.leaveMoon();
            return;
        }
        this.leaveCity();
    };

    // ---------- dive ----------
    startDive(cityName) {
        const loc = LOCATIONS.find((l) => l.name === cityName);
        if (!loc || this.dive.active) return;

        clearTimeout(this.pageDisposeTimer);
        clearTimeout(this.pauseTimer);

        this.hotspots.setVisible(false);
        this.hotspots.setHover(null);
        this.hideEarthCaption();
        this.labelRenderer.domElement.style.opacity = "0";
        sounds.play("dive", { volume: 0.5 });

        // Reset flash overlay to transparent before dive
        this.fadeEl.style.transition = "none";
        this.fadeEl.style.opacity = "0";

        this.dive.start(loc);
    }

    leaveCity() {
        if (!this.dive.arrived) return;
        clearTimeout(this.pauseTimer);
        clearTimeout(this.captionDelayTimer);
        sounds.stop("dive");

        this.hotspots.setVisible(true);

        const page = this.activeCityPage;
        this.activeCityPage = null;

        this.dive.reset();
        this.labelRenderer.domElement.style.opacity = "1";

        // Resume Earth underneath IMMEDIATELY so it animates while the city fades out
        this.animate();

        // Fade the city page out (CSS transition) then dispose
        if (page) {
            page.hide();
            clearTimeout(this.pageDisposeTimer);
            this.pageDisposeTimer = setTimeout(() => {
                try { page.dispose(); } catch (e) {}
            }, 900);
        }

        // Caption appears after fade-out starts clearing
        this.captionDelayTimer = setTimeout(() => {
            this.showEarthCaption();
        }, 650);
    }

    // ---------- moon page ----------
    openMoon() {
        if (this.moonPageActive || this.dive.active) return;

        this.moonPageActive = true;
        this.renderer.domElement.style.cursor = "";

        this.hotspots.setVisible(false);
        this.hotspots.setHover(null);
        this.hideEarthCaption();
        this.labelRenderer.domElement.style.opacity = "0";

        this.activeCityPage = new MoonPage(() => this.leaveMoon());
        this.activeCityPage.show();

        this.stop();
    }

    leaveMoon() {
        if (!this.moonPageActive) return;
        this.moonPageActive = false;
        clearTimeout(this.captionDelayTimer);

        const page = this.activeCityPage;
        this.activeCityPage = null;

        this.hotspots.setVisible(true);
        this.labelRenderer.domElement.style.opacity = "1";

        // Resume Earth underneath immediately
        this.animate();

        if (page) {
            page.hide();
            clearTimeout(this.pageDisposeTimer);
            this.pageDisposeTimer = setTimeout(() => {
                try { page.dispose(); } catch (e) {}
            }, 900);
        }

        this.captionDelayTimer = setTimeout(() => {
            this.showEarthCaption();
        }, 650);
    }

    // ---------- loop ----------
    idleMotion(elapsed) {
        const L = THREE.MathUtils.lerp;
        const g = this.earth.group;
        const c = this.camera.position;
        g.rotation.y = L(g.rotation.y, this.targetRotation, 0.02);
        g.rotation.x = L(g.rotation.x, 0, 0.02);
        c.z = L(c.z, this.targetCameraZ, 0.02);
        c.x = L(c.x, Math.sin(elapsed * 0.3) * 0.05, 0.05);
        c.y = L(c.y, 0.25 + Math.sin(elapsed * 0.25) * 0.03, 0.05);
    }

    animate = () => {
        this.animationId = requestAnimationFrame(this.animate);
        const elapsed = this.clock.getElapsedTime();
        const nowMs = performance.now();
        if (this._prevFrameMs === 0) this._prevFrameMs = nowMs;
        const dt = Math.min(0.1, (nowMs - this._prevFrameMs) / 1000);
        this._prevFrameMs = nowMs;
        this.cometElapsed += dt;
        this.stars.rotation.y += 0.00015;

        let diveT = 0;
        if (this.dive.active) {
            diveT = this.dive.update();

            // Cloud/white flash ramps in during final approach (72% → 98%)
            if (!this.dive.arrived) {
                const fadeK = THREE.MathUtils.smoothstep(diveT, 0.72, 0.98);
                this.fadeEl.style.opacity = String(fadeK * 0.95);
            }
        } else {
            this.idleMotion(elapsed);
        }

        this.camera.lookAt(0, 0, 0);

        this.earth.update(elapsed);
        this.moon.rotation.y = elapsed * 0.05;
        this.moon.userData.update(this.camera.position);
        this.hotspots.update(elapsed);
        if (this.comet) this.comet.userData.update(this.cometElapsed);

        this.renderer.render(this.scene, this.camera);
        if (this.dive.active) this.cloudDive.render(diveT);
        this.labelRenderer.render(this.scene, this.camera);
    };

    // ---------- lifecycle ----------
    start() {
        this.started = true;
        this.showEarthCaption();
        this.animate();
    }

    stop() {
        cancelAnimationFrame(this.animationId);
    }

    dispose() {
        this.stop();
        window.removeEventListener("resize", this.onResize);
        window.removeEventListener("pointermove", this.onPointerMove);
        window.removeEventListener("click", this.onClick);
        window.removeEventListener("keydown", this.onKeyDown);
        clearTimeout(this.pauseTimer);
        clearTimeout(this.captionTimer);
        clearTimeout(this.captionDelayTimer);
        clearTimeout(this.pageDisposeTimer);
        sounds.stop("dive", 0);

        this.hotspots.dispose();
        this.earth.dispose();
        if (this.moon) this.moon.userData.dispose();
        if (this.comet) this.comet.userData.dispose();
        this.cloudDive.dispose();
        if (this.activeCityPage) {
            this.activeCityPage.dispose();
        }
        this.caption.dispose();
        this.loading.dispose();
        this.renderer.dispose();

        if (this.fadeEl && this.fadeEl.parentNode) this.fadeEl.remove();

        this.labelRenderer.domElement.remove();
        this.renderer.domElement.remove();
    }

    onResize = () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.cloudDive.resize();
    };
}