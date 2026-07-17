import * as THREE from "three";
import "../style.css";
import { CSS2DRenderer, CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer.js";
// import {
//     EffectComposer,
//     RenderPass,
//     EffectPass,
//     BloomEffect
// } from "postprocessing";

import { getEarth } from "../loaders/AssetLoader";
import { createStars } from "../components/SolarSystemStar";

const LOCATIONS = [
            { name: "Planet XYZ HQ", lat: 28.6, lon: 77.2 },
            { name: "Another Spot", lat: -90.8, lon: 151.2 },
            { name: "Another", lat: 90.8, lon: 188.2 },
            { name: "Another Spot", lat: 120.8, lon: 271.2 },
        ];

const EARTH_RADIUS = 1;

export class EarthScene {

    constructor() {

        this.labelRenderer = new CSS2DRenderer();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
        this.labelRenderer.domElement.style.position = "absolute";
        this.labelRenderer.domElement.style.top = "0px";
        this.labelRenderer.domElement.style.pointerEvents = "none";
        document.body.appendChild(this.labelRenderer.domElement);


        //-------------------------
        // Raycasting for clicks
        //-------------------------

        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();

        window.addEventListener("click", this.onHotspotClick);
        //-------------------------
        // Scene
        //-------------------------

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);

        //-------------------------
        // Camera
        //-------------------------

        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        // Start far away
        // this.camera.position.set(0, 0, 10);
        this.camera.position.set(0, 0, 30);
        
        //-------------------------
        // Renderer
        //-------------------------

        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        document.body.appendChild(
            this.renderer.domElement
        );


         // match your actual Sphere geometry radius

        //-------------------------
        // Bloom
        //-------------------------

        // this.composer = new EffectComposer(this.renderer);

        // this.composer.addPass(
        //     new RenderPass(
        //         this.scene,
        //         this.camera
        //     )
        // );

        // this.composer.addPass(
        //     new EffectPass(
        //         this.camera,

        //         new BloomEffect({

        //             intensity: 2.5,

        //             luminanceThreshold: 0.05,

        //             mipmapBlur: true

        //         })

        //     )
        // );

        //-------------------------
        // Lights
        //-------------------------

        const ambient = new THREE.AmbientLight(
            0xffffff,
            2
        );

        this.scene.add(ambient);

        const sun = new THREE.DirectionalLight(
            0xffffff,
            6
        );

        sun.position.set(
            15,
            10,
            10
        );

        this.scene.add(sun);

        // Rim light

        const rim = new THREE.DirectionalLight(
            0x88bbff,
            2
        );

        rim.position.set(
            -10,
            5,
            -10
        );

        this.scene.add(rim);

        //-------------------------
        // Stars
        //-------------------------

        this.stars = createStars();

        this.scene.add(this.stars);

        //-------------------------
        // Earth
        //-------------------------

        this.earth = getEarth();
        console.log(this.earth);
        if (this.earth) {

            this.earth.traverse((child) => {

                if (child.isMesh) {

                    console.log("Mesh:", child.name);
                    console.log("Material:", child.material);
                    console.log("Texture:", child.material.map);

                }

            });

            this.earth.position.set(
                0,
                0,
                0
            );

            this.scene.add(this.earth);

            // Start from another side of Earth
            this.earth.rotation.y =
                THREE.MathUtils.degToRad(-20);

            // Final rotation where India is visible.
            // Adjust this later if needed.
            this.targetRotation =
                THREE.MathUtils.degToRad(-200);
                this.hotspots = [];
        this.hotspotGroup = new THREE.Group();
         this.setupHotspots();
            this.earth.add(this.hotspotGroup);

        }

        //-------------------------
        // Camera zoom
        //-------------------------

        this.targetCameraZ = 22;
        //-------------------------
        // Clock
        //-------------------------

        this.clock = new THREE.Clock();

        this.animationId = null;

        //-------------------------
        // Resize
        //-------------------------

        window.addEventListener(
            "resize",
            this.onResize
        );

    }

    //---------------------------------------------------
    // Setup hotspot markers + labels
    //---------------------------------------------------

    setupHotspots() {

        LOCATIONS.forEach((loc) => {

            const pos = this.latLonToVector3(
                loc.lat,
                loc.lon,
                EARTH_RADIUS * 1.01
            );

            const markerGeo = new THREE.SphereGeometry(0.015, 16, 16);
            const markerMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
            const marker = new THREE.Mesh(markerGeo, markerMat);

            marker.position.copy(pos);
            marker.userData = { name: loc.name };

            this.hotspots.push(marker);
            this.hotspotGroup.add(marker);

            // Label
            const div = document.createElement("div");
            div.className = "planet-label";
            div.textContent = loc.name;
            div.style.color = "white";
            div.style.fontSize = "12px";
            div.style.textShadow = "0 0 4px black";

            const labelPos = this.latLonToVector3(
                loc.lat,
                loc.lon,
                EARTH_RADIUS * 1.05
            );

            const labelObj = new CSS2DObject(div);
            labelObj.position.copy(labelPos);
            this.hotspotGroup.add(labelObj);

        });

    }

    //---------------------------------------------------
    // Lat/Lon to Vector3
    //---------------------------------------------------

    latLonToVector3(lat, lon, radius) {

        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);

        const x = -radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);

        return new THREE.Vector3(x, y, z);

    }

    //---------------------------------------------------
    // Handle hotspot clicks
    //---------------------------------------------------

    onHotspotClick = (event) => {

        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.hotspots);

        if (intersects.length > 0) {

            const clicked = intersects[0].object;
            console.log("Clicked hotspot:", clicked.userData.name);
            // TODO: open popup / navigate / trigger camera zoom-in etc.

        }

    };

    //---------------------------------------------------
    // Animation
    //---------------------------------------------------

    animate = () => {

        this.animationId = requestAnimationFrame(this.animate);

        const elapsed = this.clock.getElapsedTime();

        //---------------------------------------------------
        // Rotate stars slowly
        //---------------------------------------------------

        this.stars.rotation.y += 0.00015;

        //---------------------------------------------------
        // Rotate Earth towards India
        //---------------------------------------------------

        if (this.earth) {

            this.earth.rotation.y = THREE.MathUtils.lerp(
                this.earth.rotation.y,
                this.targetRotation,
                0.02
            );

        }

        //---------------------------------------------------
        // Zoom camera
        //---------------------------------------------------

        this.camera.position.z = THREE.MathUtils.lerp(
            this.camera.position.z,
            this.targetCameraZ,
            0.02
        );

        //---------------------------------------------------
        // Small cinematic floating movement
        //---------------------------------------------------

        this.camera.position.x =
            Math.sin(elapsed * 0.3) * 0.15;

        this.camera.position.y =
            Math.sin(elapsed * 0.25) * 0.08;

        this.camera.lookAt(0, 0, 0);

        //---------------------------------------------------
        // Render
        //---------------------------------------------------

        // this.composer.render();
        this.renderer.render(
            this.scene,
            this.camera
        );

        this.labelRenderer.render(
            this.scene,
            this.camera
        );

    };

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

        window.removeEventListener(
            "resize",
            this.onResize
        );

        this.renderer.dispose();
        window.removeEventListener("click", this.onHotspotClick);
        this.labelRenderer.domElement.remove();

        this.renderer.domElement.remove();

    }

    //---------------------------------------------------
    // Resize
    //---------------------------------------------------

    onResize = () => {

        this.camera.aspect =
            window.innerWidth /
            window.innerHeight;

        this.camera.updateProjectionMatrix();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        // this.composer.setSize(
        //     window.innerWidth,
        //     window.innerHeight
        // );

    };

}