import * as THREE from "three";
import { TIFFLoader } from "three/addons/loaders/TIFFLoader.js";

export class LoadingScreen {
    constructor() {
        this.ready = false;
        this.manager = new THREE.LoadingManager();
        this.tiffLoader = new TIFFLoader(this.manager);
        this.textureLoader = new THREE.TextureLoader(this.manager);

        this.el = document.createElement("div");
        this.el.id = "loading";
        this.el.innerHTML = `
            <div class="loading-title">EARTH</div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
            <div class="loading-text">Loading satellite data...</div>
        `;
        document.body.appendChild(this.el);

        const progress = this.el.querySelector(".loading-progress");
        const text = this.el.querySelector(".loading-text");

        this.manager.onProgress = (url, loaded, total) => {
            progress.style.width = `${(loaded / total) * 100}%`;
            text.textContent = `Loading ${loaded} / ${total}`;
        };
        this.manager.onLoad = () => {
            this.ready = true;
            setTimeout(() => this.el.classList.add("hidden"), 500);
        };
        this.manager.onError = (url) => console.error("Failed to load:", url);
    }

    dispose() {
        this.el.remove();
    }
}