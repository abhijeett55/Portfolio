import * as THREE from "three";
import "../style.css";
import { CSS2DRenderer, CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { TIFFLoader } from "three/addons/loaders/TIFFLoader.js";
import { createStars } from "../components/SolarSystemStar";
import earthVertexShader from "../shaders/earth/earth.vert.glsl?raw";
import earthFragmentShader from "../shaders/earth/earth.frag.glsl?raw";
import cloudsVertexShader from "../shaders/earth/clouds.vert.glsl?raw";
import cloudsFragmentShader from "../shaders/earth/clouds.frag.glsl?raw";
import atmosphereVertexShader from "../shaders/earth/atmosphere.vert.glsl?raw";
import atmosphereFragmentShader from "../shaders/earth/atmosphere.frag.glsl?raw";

const LOCATIONS = [
    { name: "Mumbai",  lat: 19.08, lon: 72.88 },
    { name: "Kolkata", lat: 22.57, lon: 88.36 },
    { name: "Bhopal",  lat: 23.26, lon: 77.41 },
];

const EARTH_RADIUS = 1;
const TEXTURE_PATH = "/texture/";
const FOCUS_LON = 80;

export class EarthScene {

    constructor() {
        this.labelRenderer = new CSS2DRenderer();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
        this.labelRenderer.domElement.style.position = "absolute";
        this.labelRenderer.domElement.style.top = "0px";
        this.labelRenderer.domElement.style.pointerEvents = "none";
        document.body.appendChild(this.labelRenderer.domElement);
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        window.addEventListener("click", this.onHotspotClick);
        this.setupCaption();
        // this.showCaption("DISTANT GALAXY");
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        this.camera = new THREE.PerspectiveCamera(
            35,
            window.innerWidth / window.innerHeight,
            0.01,
            1000
        );
        this.camera.position.set(0, 0, 9);
        this.targetCameraZ = 3.2;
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
        this.setupLoading();
        this.stars = createStars();
        this.scene.add(this.stars);
        this.sunDirection = new THREE.Vector3(4.0, 1.5, 4.0).normalize();
        this.loadTextures();
        this.createEarth();
        this.earthGroup.rotation.y = THREE.MathUtils.degToRad(-20);
        this.targetRotation = THREE.MathUtils.degToRad(-90 - FOCUS_LON);
        this.hotspots = [];
        this.hotspotGroup = new THREE.Group();
        this.setupHotspots();
        this.earthGroup.add(this.hotspotGroup);
        this.clock = new THREE.Clock();
        this.animationId = null;
        window.addEventListener("resize", this.onResize);
    }

    setupCaption() {
        this.caption = document.createElement("div");
        this.caption.className = "planet-caption";

        this.caption.innerHTML = `
            <div class="planet-caption-name"></div>
            <div class="planet-caption-year"></div>
        `;
        document.body.appendChild(this.caption);
        this.captionName =
            this.caption.querySelector(".planet-caption-name");
        this.captionYear =
            this.caption.querySelector(".planet-caption-year");
        this.typeSound = new Audio("/sounds/type.mp3");
        this.typeSound.volume = 0.3;
        this.typingTimer = null;
    }

    showCaption(name, year = "") {
        clearInterval(this.typingTimer);
        const nameText = String(name);
        const yearText = String(year);
        this.captionName.textContent = "";
        this.captionYear.textContent = "";
        this.caption.classList.add("show");
        let n = 0;
        let y = 0;
        this.typingTimer = setInterval(() => {
            if (n < nameText.length) {
                n++;
                this.captionName.textContent =
                    nameText.slice(0, n);
            } else if (y < yearText.length) {
                y++;
                this.captionYear.textContent =
                    yearText.slice(0, y);
            } else {
                clearInterval(this.typingTimer);
                this.typingTimer = null;
                return;
            }
            this.typeSound.currentTime = 0;
            this.typeSound.play().catch(() => {});
        }, 60);
    }

    hideCaption() {
        clearInterval(this.typingTimer);
        this.caption.classList.remove("show");
    }

    setupLoading() {
        this.loadingManager = new THREE.LoadingManager();
        this.tiffLoader = new TIFFLoader(this.loadingManager);
        this.textureLoader = new THREE.TextureLoader(this.loadingManager);
        this.loadingEl = document.createElement("div");
        this.loadingEl.id = "loading";
        this.loadingEl.innerHTML = `
            <div class="loading-title">EARTH</div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
            <div class="loading-text">Loading satellite data...</div>
        `;
        document.body.appendChild(this.loadingEl);
        const progress = this.loadingEl.querySelector(".loading-progress");
        const loadingText = this.loadingEl.querySelector(".loading-text");

        this.loadingManager.onProgress = (url, loaded, total) => {
            progress.style.width = `${(loaded / total) * 100}%`;
            loadingText.textContent = `Loading ${loaded} / ${total}`;
        };
        this.loadingManager.onLoad = () => {
            setTimeout(() => this.loadingEl.classList.add("hidden"), 500);
        };
        this.loadingManager.onError = (url) => {
            console.error("Failed to load:", url);
        };
    }

    prepareTexture(texture, colorSpace) {
        texture.colorSpace = colorSpace;
        texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        return texture;
    }

    loadTextures() {
        const srgb = THREE.SRGBColorSpace;
        const linear = THREE.NoColorSpace;
        this.textures = {
            earthColor: this.prepareTexture(
                this.tiffLoader.load(TEXTURE_PATH + "earth_color_10K.tif"),
                srgb
            ),
            clouds: this.prepareTexture(
                this.tiffLoader.load(TEXTURE_PATH + "earth_clouds_8K.tif"),
                linear
            ),
            night: this.prepareTexture(
                this.tiffLoader.load(TEXTURE_PATH + "earth_nightlights_10K.tif"),
                srgb
            ),
            specular: this.prepareTexture(
                this.tiffLoader.load(TEXTURE_PATH + "specular_map_8k.tif"),
                linear
            ),
            landOcean: this.prepareTexture(
                this.textureLoader.load(TEXTURE_PATH + "earth_landocean_8K.png"),
                linear
            ),
            topography: this.prepareTexture(
                this.textureLoader.load(TEXTURE_PATH + "topography_10k.png"),
                linear
            )
        };
    }

    
    createEarth() {
        const t = this.textures;
        this.earthGroup = new THREE.Group();
        this.earthGroup.position.set(0, 0, 0);
        this.earth = this.earthGroup;
        this.earthMaterial = new THREE.ShaderMaterial({
            vertexShader: earthVertexShader,
            fragmentShader: earthFragmentShader,
            uniforms: {
                uDayMap: { value: t.earthColor },
                uNightMap: { value: t.night },
                uSpecularMap: { value: t.specular },
                uLandOceanMap: { value: t.landOcean },
                uTopographyMap: { value: t.topography },
                uCloudMap: { value: t.clouds },
                uSunDirection: { value: this.sunDirection },
                uCameraPosition: { value: this.camera.position },
                uTime: { value: 0 },
                uTopographyStrength: { value: 0.003 },
                uOceanSpecularStrength: { value: 1.2 },
                uNightLightStrength: { value: 2.2 },
                uCloudShadowStrength: { value: 0.55 }
            },
            side: THREE.FrontSide
        });
        this.earthMesh = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS, 384, 384),
            this.earthMaterial
        );
        this.earthGroup.add(this.earthMesh);
        this.cloudMaterial = new THREE.ShaderMaterial({
            vertexShader: cloudsVertexShader,
            fragmentShader: cloudsFragmentShader,
            uniforms: {
                uCloudMap: { value: t.clouds },
                uSunDirection: { value: this.sunDirection },
                uCameraPosition: { value: this.camera.position },
                uTime: { value: 0 }
            },
            transparent: true,
            depthWrite: false,
            side: THREE.FrontSide
        });
        this.clouds = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS * 1.012, 256, 256),
            this.cloudMaterial
        );
        this.earthGroup.add(this.clouds);
        this.atmosphereMaterial = new THREE.ShaderMaterial({
            vertexShader: atmosphereVertexShader,
            fragmentShader: atmosphereFragmentShader,
            uniforms: {
                uSunDirection: { value: this.sunDirection },
                uCameraPosition: { value: this.camera.position }
            },
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.BackSide
        });
        this.atmosphere = new THREE.Mesh(
            new THREE.SphereGeometry(EARTH_RADIUS * 1.035, 256, 256),
            this.atmosphereMaterial
        );
        this.earthGroup.add(this.atmosphere);
        this.scene.add(this.earthGroup);
    }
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

    onHotspotClick = (event) => {
        this.mouse.x =
            (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y =
            -(event.clientY / window.innerHeight) * 2 + 1;
        this.raycaster.setFromCamera(
            this.mouse,
            this.camera
        );
        const intersects = this.raycaster.intersectObjects(
            this.hotspots,
            false
        );
        if (intersects.length === 0) {
            return;
        }
        const clicked = intersects[0].object;
        const cityName = clicked.userData.name;
        console.log("Clicked hotspot:", cityName);
        this.showCaption(cityName);
    };

    latLonToVector3(lat, lon, radius) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);
        const x = -radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);
        return new THREE.Vector3(x, y, z);
    }
    // onHotspotClick = (event) => {
    //     this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    //     this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    //     this.raycaster.setFromCamera(this.mouse, this.camera);
    //     const intersects = this.raycaster.intersectObjects([
    //         this.earthMesh,
    //         ...this.hotspots
    //     ]);
    //     if (intersects.length > 0 && this.hotspots.includes(intersects[0].object)) {
    //         const clicked = intersects[0].object;
    //         console.log("Clicked hotspot:", clicked.userData.name);
    //     }
    // };

    animate = () => {
        this.animationId = requestAnimationFrame(this.animate);
        const elapsed = this.clock.getElapsedTime();
        this.stars.rotation.y += 0.00015;
        this.earthGroup.rotation.y = THREE.MathUtils.lerp(
            this.earthGroup.rotation.y,
            this.targetRotation,
            0.02
        );
        this.clouds.rotation.y = elapsed * 0.003;
        this.camera.position.z = THREE.MathUtils.lerp(
            this.camera.position.z,
            this.targetCameraZ,
            0.02
        );
        this.camera.position.x = Math.sin(elapsed * 0.3) * 0.05;
        this.camera.position.y = 0.25 + Math.sin(elapsed * 0.25) * 0.03;
        this.camera.lookAt(0, 0, 0);
        this.earthMaterial.uniforms.uTime.value = elapsed;
        this.cloudMaterial.uniforms.uTime.value = elapsed;
        this.renderer.render(this.scene, this.camera);
        this.labelRenderer.render(this.scene, this.camera);
    };

    start() {
        this.showCaption(
            "PRESENT DAY",
            "PLANET EARTH"
        );
        this.animate();
    }

    stop() {
        cancelAnimationFrame(this.animationId);
    }

    dispose() {
        this.stop();
        window.removeEventListener("resize", this.onResize);
        window.removeEventListener("click", this.onHotspotClick);
        [this.earthMesh, this.clouds, this.atmosphere].forEach((mesh) => {
            mesh.geometry.dispose();
            mesh.material.dispose();
        });
        Object.values(this.textures).forEach((tex) => tex.dispose());
        this.renderer.dispose();
        clearInterval(this.typingTimer);
        this.caption.remove();
        this.loadingEl.remove();
        this.labelRenderer.domElement.remove();
        this.renderer.domElement.remove();
    }
    onResize = () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.labelRenderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
}