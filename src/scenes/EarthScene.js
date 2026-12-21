// import * as THREE from "three";
// import "./EarthScene.css";
// import { CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
// import { createStars } from "../components/SolarSystemStar";
// import { Caption } from "../components/Caption";
// import { LoadingScreen } from "../components/LoadingScreen";
// import { loadEarthTextures } from "../components/EarthTextures";
// import { Earth } from "../components/Earth";
// import { Hotspots } from "../components/Hotspots";
// import { CloudDescentScene } from "./CloudDescentScene";
// import { DiveController } from "./DiveController";
// import { sounds } from "../config/SoundManager";
// import { LOCATIONS, FOCUS_LON } from "../config/constants";

// import { Mumbai } from "../pages/Mumbai";
// import { Kolkata } from "../pages/Kolkata";
// import { Bhopal } from "../pages/Bhopal";
// import { createMoon } from "../components/Moon";

// export class EarthScene {

//     constructor() {
//         this.started = false;
//         this.animationId = null;
//         this.clock = new THREE.Clock();

//         this.activeCityPage = null;

//         this.createRenderers();
//         this.createCamera();

//         this.caption = new Caption();
//         this.loading = new LoadingScreen();
//         this.cloudDive = new CloudDescentScene(this.renderer);




//         this.scene = new THREE.Scene();
//         this.scene.background = new THREE.Color(0x000000);
//         this.stars = createStars();
//         this.scene.add(this.stars);

//         const sunDirection = new THREE.Vector3(4.0, 1.5, 4.0).normalize();
//         this.moon = createMoon({
//             sunDirection,
//             position: new THREE.Vector3(-1.90, 0.95, 0.45),
//             radius: 0.42,
//         });
//         this.scene.add(this.moon);
//         const textures = loadEarthTextures(this.loading, this.renderer);
//         this.earth = new Earth(textures, sunDirection, this.camera.position);
//         this.earth.group.rotation.y = THREE.MathUtils.degToRad(-20);
//         this.targetRotation = THREE.MathUtils.degToRad(-90 - FOCUS_LON);
//         this.scene.add(this.earth.group);

//         this.hotspots = new Hotspots(this.camera, this.renderer.domElement);
//         this.earth.group.add(this.hotspots.group);

//         this.dive = new DiveController({
//             camera: this.camera,
//             earthGroup: this.earth.group,
//             onArrive: (city) => {
//                 sounds.stop("dive");

//                 if (city === "Mumbai") {
//                     this.activeCityPage = new Mumbai(() => this.leaveCity());
//                 } else if (city === "Kolkata") {
//                     this.activeCityPage = new Kolkata(() => this.leaveCity());
//                 } else if (city === "Bhopal") {
//                     this.activeCityPage = new Bhopal(() => this.leaveCity());
//                 }

//                 if (this.activeCityPage) {
//                     this.activeCityPage.show();
//                 }

//                 this.pauseTimer = setTimeout(() => {
//                     if (this.dive.active) this.stop();
//                 }, 900);
//             }
//         });

//         window.addEventListener("resize", this.onResize);
//         window.addEventListener("pointermove", this.onPointerMove);
//         window.addEventListener("click", this.onClick);
//         window.addEventListener("keydown", this.onKeyDown);
//     }

//     get ready() {
//         return this.loading.ready;
//     }

//     createRenderers() {
//         this.labelRenderer = new CSS2DRenderer();
//         this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
//         const el = this.labelRenderer.domElement;
//         el.style.position = "absolute";
//         el.style.top = "0px";
//         el.style.pointerEvents = "none";
//         document.body.appendChild(el);

//         this.renderer = new THREE.WebGLRenderer({
//             antialias: true,
//             powerPreference: "high-performance"
//         });
//         this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         this.renderer.setSize(window.innerWidth, window.innerHeight);
//         this.renderer.outputColorSpace = THREE.SRGBColorSpace;
//         this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
//         this.renderer.toneMappingExposure = 1.15;
//         document.body.appendChild(this.renderer.domElement);
//     }

//     createCamera() {
//         this.camera = new THREE.PerspectiveCamera(
//             35, window.innerWidth / window.innerHeight, 0.01, 1000
//         );
//         this.camera.position.set(0, 0, 9);
//         this.targetCameraZ = 3.2;
//     }

//     // ---------- input ----------
//     get inputLocked() {
//         return !this.started || this.dive.active || !this.ready;
//     }

//     onPointerMove = (event) => {
//         if (this.inputLocked) return;
//         this.hotspots.setHover(this.hotspots.pick(event));
//     };

//     onClick = (event) => {
//         if (this.inputLocked) return;
//         const city = this.hotspots.pick(event);
//         if (city) this.startDive(city);
//     };

//     onKeyDown = (e) => {
//         if (e.key === "Escape") this.leaveCity();
//     };

//     // ---------- dive ----------
//     startDive(cityName) {
//         const loc = LOCATIONS.find((l) => l.name === cityName);
//         if (!loc || this.dive.active) return;

//         this.hotspots.setVisible(false);
//         this.hotspots.setHover(null);
//         this.caption.hide();
//         this.labelRenderer.domElement.style.opacity = "0";
//         sounds.play("dive", { volume: 0.5 });
//         this.dive.start(loc);
//     }

//     leaveCity() {
//         if (!this.dive.arrived) return;
//         clearTimeout(this.pauseTimer);
//         cancelAnimationFrame(this.animationId);
//         sounds.stop("dive");

//         this.hotspots.setVisible(true);
//         // this.cityPage.hide();

//         if (this.activeCityPage) {
//             this.activeCityPage.hide();
//             this.activeCityPage.dispose();
//             this.activeCityPage = null;
//         }


//         this.dive.reset();
//         this.labelRenderer.domElement.style.opacity = "1";
//         this.animate();
//         this.caption.show("PRESENT DAY", "PLANET EARTH");
//     }

//     // ---------- loop ----------
//     idleMotion(elapsed) {
//         const L = THREE.MathUtils.lerp;
//         const g = this.earth.group;
//         const c = this.camera.position;
//         g.rotation.y = L(g.rotation.y, this.targetRotation, 0.02);
//         g.rotation.x = L(g.rotation.x, 0, 0.02);
//         c.z = L(c.z, this.targetCameraZ, 0.02);
//         c.x = L(c.x, Math.sin(elapsed * 0.3) * 0.05, 0.05);
//         c.y = L(c.y, 0.25 + Math.sin(elapsed * 0.25) * 0.03, 0.05);
//     }

//     animate = () => {
//         this.animationId = requestAnimationFrame(this.animate);
//         const elapsed = this.clock.getElapsedTime();
//         this.stars.rotation.y += 0.00015;

//         let diveT = 0;
//         if (this.dive.active) diveT = this.dive.update();
//         else this.idleMotion(elapsed);
//         this.camera.lookAt(0, 0, 0);

//         this.earth.update(elapsed);
//         this.moon.rotation.y = elapsed * 0.05;
//         this.moon.userData.update(this.camera.position);
//         this.hotspots.update(elapsed);

//         this.renderer.render(this.scene, this.camera);
//         if (this.dive.active) this.cloudDive.render(diveT);
//         this.labelRenderer.render(this.scene, this.camera);
//     };

//     // ---------- lifecycle ----------
//     start() {
//         this.started = true;
//         this.caption.show("PRESENT DAY", "PLANET EARTH");
//         this.animate();
//     }

//     stop() {
//         cancelAnimationFrame(this.animationId);
//     }

//     dispose() {
//         this.stop();
//         window.removeEventListener("resize", this.onResize);
//         window.removeEventListener("pointermove", this.onPointerMove);
//         window.removeEventListener("click", this.onClick);
//         window.removeEventListener("keydown", this.onKeyDown);
//         clearTimeout(this.pauseTimer);
//         sounds.stop("dive", 0);

//         this.hotspots.dispose();
//         this.earth.dispose();
//         if (this.moon) this.moon.userData.dispose();
//         this.cloudDive.dispose();
//         if (this.activeCityPage) {
//             this.activeCityPage.dispose();
//         }
//         // this.cityPage.dispose();
//         this.caption.dispose();
//         this.loading.dispose();
//         this.renderer.dispose();

//         this.labelRenderer.domElement.remove();
//         this.renderer.domElement.remove();
//     }

//     onResize = () => {
//         this.camera.aspect = window.innerWidth / window.innerHeight;
//         this.camera.updateProjectionMatrix();
//         this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
//         this.renderer.setSize(window.innerWidth, window.innerHeight);
//         this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         this.cloudDive.resize();
//     };
// }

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

        this.moonRaycaster = new THREE.Raycaster();
        this.moonPointer = new THREE.Vector2();

        this.createRenderers();
        this.createCamera();

        this.caption = new Caption();
        this.loading = new LoadingScreen();
        this.cloudDive = new CloudDescentScene(this.renderer);

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        this.stars = createStars();
        this.scene.add(this.stars);

        const sunDirection = new THREE.Vector3(4.0, 1.5, 4.0).normalize();

        // Small GLSL moon on the right side.
        // If it appears on the left in your view, flip the sign of x.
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

                this.pauseTimer = setTimeout(() => {
                    if (this.dive.active) this.stop();
                }, 900);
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

        // Only react to clicks on the 3D canvas — stops city/moon page UI
        // (back buttons, cards, etc.) from leaking through to Earth.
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

        this.hotspots.setVisible(false);
        this.hotspots.setHover(null);
        this.caption.hide();
        this.labelRenderer.domElement.style.opacity = "0";
        sounds.play("dive", { volume: 0.5 });
        this.dive.start(loc);
    }

    leaveCity() {
        if (!this.dive.arrived) return;
        clearTimeout(this.pauseTimer);
        cancelAnimationFrame(this.animationId);
        sounds.stop("dive");

        this.hotspots.setVisible(true);

        if (this.activeCityPage) {
            this.activeCityPage.hide();
            this.activeCityPage.dispose();
            this.activeCityPage = null;
        }

        this.dive.reset();
        this.labelRenderer.domElement.style.opacity = "1";
        this.animate();
        this.caption.show("PRESENT DAY", "PLANET EARTH");
    }

    // ---------- moon page ----------
    openMoon() {
        if (this.moonPageActive || this.dive.active) return;

        this.moonPageActive = true;
        this.renderer.domElement.style.cursor = "";

        this.hotspots.setVisible(false);
        this.hotspots.setHover(null);
        this.caption.hide();
        this.labelRenderer.domElement.style.opacity = "0";

        this.activeCityPage = new MoonPage(() => this.leaveMoon());
        this.activeCityPage.show();

        // Pause the Earth loop while the Moon page renders
        this.stop();
    }

    leaveMoon() {
        if (!this.moonPageActive) return;
        this.moonPageActive = false;

        if (this.activeCityPage) {
            this.activeCityPage.hide();
            this.activeCityPage.dispose();
            this.activeCityPage = null;
        }

        this.hotspots.setVisible(true);
        this.labelRenderer.domElement.style.opacity = "1";
        this.caption.show("PRESENT DAY", "PLANET EARTH");

        // Resume the Earth loop
        this.animate();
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
        if (this.dive.active) diveT = this.dive.update();
        else this.idleMotion(elapsed);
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
        this.caption.show("PRESENT DAY", "PLANET EARTH");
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