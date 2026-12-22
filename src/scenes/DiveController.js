import * as THREE from "three";
import { DIVE_DURATION, DIVE_END_Z } from "../config/constants";

const easeInOutCubic = (x) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

export class DiveController {
    constructor({ camera, earthGroup, onArrive }) {
        this.camera = camera;
        this.earthGroup = earthGroup;
        this.onArrive = onArrive;
        this.state = null;
        this.baseFov = camera.fov;
    }

    get active() { return this.state !== null; }
    get arrived() { return this.state?.arrived === true; }
    get city() { return this.state?.city; }

    start(loc) {
        if (this.state) return;
        this.baseFov = this.camera.fov;
        this.state = {
            city: loc.name,
            start: performance.now(),
            fromZ: this.camera.position.z,
            fromY: this.camera.position.y,
            fromFov: this.camera.fov,
            fromRotY: this.earthGroup.rotation.y,
            fromRotX: this.earthGroup.rotation.x,
            toRotY: THREE.MathUtils.degToRad(-90 - loc.lon),
            toRotX: THREE.MathUtils.degToRad(loc.lat),
            arrived: false
        };
    }

    update() {
        const d = this.state;
        const raw = Math.min((performance.now() - d.start) / (DIVE_DURATION * 1000), 1);

        // Rotation eased across first 70% of the dive
        const turnT = THREE.MathUtils.smoothstep(raw, 0, 0.7);

        // Zoom starts a bit after rotation begins, eased in-out
        const zoomT = THREE.MathUtils.smoothstep(raw, 0.12, 1);
        const zoomEase = easeInOutCubic(zoomT);

        this.earthGroup.rotation.y = THREE.MathUtils.lerp(d.fromRotY, d.toRotY, turnT);
        this.earthGroup.rotation.x = THREE.MathUtils.lerp(d.fromRotX, d.toRotX, turnT);

        // Slight cinematic lateral arc
        this.camera.position.x = Math.sin(raw * Math.PI) * 0.16;
        this.camera.position.y = THREE.MathUtils.lerp(d.fromY, 0.06, turnT);
        this.camera.position.z = THREE.MathUtils.lerp(d.fromZ, DIVE_END_Z, zoomEase);

        // Subtle FOV punch-in for speed sensation
        const fov = THREE.MathUtils.lerp(d.fromFov, d.fromFov - 7, zoomEase);
        if (Math.abs(this.camera.fov - fov) > 0.001) {
            this.camera.fov = fov;
            this.camera.updateProjectionMatrix();
        }

        if (raw >= 1 && !d.arrived) {
            d.arrived = true;
            this.onArrive(d.city);
        }
        return raw;
    }

    reset() {
        if (this.camera) {
            this.camera.fov = this.baseFov;
            this.camera.updateProjectionMatrix();
            this.camera.position.x = 0;
            this.camera.position.y = 0.25;
        }
        this.state = null;
    }
}