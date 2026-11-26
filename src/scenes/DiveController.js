import * as THREE from "three";
import { DIVE_DURATION, DIVE_END_Z } from "../config/constants";

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export class DiveController {
    constructor({ camera, earthGroup, onArrive }) {
        this.camera = camera;
        this.earthGroup = earthGroup;
        this.onArrive = onArrive;
        this.state = null;
    }

    get active() { return this.state !== null; }
    get arrived() { return this.state?.arrived === true; }
    get city() { return this.state?.city; }

    start(loc) {
        if (this.state) return;
        this.state = {
            city: loc.name,
            start: performance.now(),
            fromZ: this.camera.position.z,
            fromRotY: this.earthGroup.rotation.y,
            fromRotX: this.earthGroup.rotation.x,
            toRotY: THREE.MathUtils.degToRad(-90 - loc.lon),
            toRotX: THREE.MathUtils.degToRad(loc.lat),
            arrived: false
        };
    }

    // returns progress 0..1
    update() {
        const d = this.state;
        const t = Math.min((performance.now() - d.start) / (DIVE_DURATION * 1000), 1);
        const turn = THREE.MathUtils.smoothstep(t, 0, 0.4);

        this.earthGroup.rotation.y = THREE.MathUtils.lerp(d.fromRotY, d.toRotY, turn);
        this.earthGroup.rotation.x = THREE.MathUtils.lerp(d.fromRotX, d.toRotX, turn);
        this.camera.position.x = 0;
        this.camera.position.y = 0.25 * (1 - turn);
        this.camera.position.z = THREE.MathUtils.lerp(d.fromZ, DIVE_END_Z, easeInOut(t));

        if (t >= 1 && !d.arrived) {
            d.arrived = true;
            this.onArrive(d.city);
        }
        return t;
    }

    reset() {
        this.state = null;
    }
}