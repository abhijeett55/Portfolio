import * as THREE from "three";
import { CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { EARTH_RADIUS, LOCATIONS } from "../config/constants";
import { latLonToVector3 } from "../utils/geo";

const TEAL = 0x4fe3c1;
const WHITE = 0xcfeee6;
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const mat = (color, opacity = 1) =>
    new THREE.MeshBasicMaterial({
        color, transparent: true, opacity,
        side: THREE.DoubleSide, depthWrite: false
    });

export class Hotspots {
    constructor(camera, domElement) {
        this.camera = camera;
        this.domElement = domElement;
        this.group = new THREE.Group();
        this.pins = [];
        this.hitTargets = [];
        this.hoverName = null;

        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.globe = new THREE.Sphere(new THREE.Vector3(), EARTH_RADIUS);
        this.tmp = new THREE.Vector3();
        this.lastT = null;

        LOCATIONS.forEach((loc, i) => this.createPin(loc, i));
    }

    createPin(loc, i) {
        const normal = latLonToVector3(loc.lat, loc.lon, 1).normalize();

        const pin = new THREE.Group();
        pin.position.copy(normal).multiplyScalar(EARTH_RADIUS * 1.014);
        pin.quaternion.setFromUnitVectors(Z_AXIS, normal);
        pin.renderOrder = 10;

        const core = new THREE.Mesh(new THREE.CircleGeometry(0.008, 24), mat(WHITE));
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.0225, 48), mat(TEAL, 0.9));
        const pulse = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.0225, 48), mat(TEAL));

        const arcs = new THREE.Group();
        for (let k = 0; k < 4; k++) {
            arcs.add(new THREE.Mesh(
                new THREE.RingGeometry(0.032, 0.037, 16, 1, (k * Math.PI) / 2, Math.PI / 3),
                mat(WHITE, 0.9)
            ));
        }

        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.05, 6), mat(TEAL, 0.8));
        beam.rotation.x = Math.PI / 2;
        beam.position.z = 0.025;

        const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.01), mat(WHITE));
        diamond.position.z = 0.06;

        const hit = new THREE.Mesh(
            new THREE.SphereGeometry(0.03, 12, 12),
            new THREE.MeshBasicMaterial({ visible: false })
        );
        hit.position.z = 0.01;
        hit.userData = { name: loc.name };

        pin.add(core, ring, pulse, arcs, beam, diamond, hit);
        this.group.add(pin);
        this.hitTargets.push(hit);

        const div = document.createElement("div");
        div.className = "planet-label";
        div.textContent = loc.name;
        const label = new CSS2DObject(div);
        label.position.copy(normal).multiplyScalar(EARTH_RADIUS * 1.1);
        label.center.set(loc.anchor ?? 0.5, 0.5);
        this.group.add(label);

        pin.userData = {
            name: loc.name, pulse, arcs, diamond, label: div,
            hover: 0, target: 0, phase: i * 0.33
        };
        this.pins.push(pin);
    }

    // returns a city name, or null
    pick(event) {
        this.mouse.set(
            (event.clientX / window.innerWidth) * 2 - 1,
            -(event.clientY / window.innerHeight) * 2 + 1
        );
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const hits = this.raycaster.intersectObjects(this.hitTargets, false);
        if (!hits.length) return null;

        const ray = this.raycaster.ray;
        if (ray.intersectSphere(this.globe, this.tmp) &&
            ray.origin.distanceTo(this.tmp) < hits[0].distance) {
            return null;   // globe is in front of the pin
        }
        return hits[0].object.userData.name;
    }

    setHover(name) {
        if (name === this.hoverName) return;
        this.hoverName = name;
        this.pins.forEach((p) => { p.userData.target = p.userData.name === name ? 1 : 0; });
        this.domElement.style.cursor = name ? "pointer" : "default";
    }

    setVisible(visible) {
        this.group.visible = visible;
    }

    update(elapsed) {
        const dt = Math.min(elapsed - (this.lastT ?? elapsed), 0.1);
        this.lastT = elapsed;
        const base = THREE.MathUtils.clamp(this.camera.position.z / 3.2, 0.4, 1.4);
        const wp = new THREE.Vector3(), toCam = new THREE.Vector3(), n = new THREE.Vector3();

        this.pins.forEach((pin) => {
            const u = pin.userData;
            u.hover = THREE.MathUtils.lerp(u.hover, u.target, 0.15);

            const phase = (elapsed * 0.7 + u.phase) % 1;
            u.pulse.scale.setScalar(1 + phase * 2.5);
            u.pulse.material.opacity = (1 - phase) * 0.7;

            u.arcs.rotation.z += dt * (0.5 + u.hover * 4);
            u.arcs.scale.setScalar(1 + u.hover * 0.3);
            u.diamond.rotation.z += dt * 1.5;
            u.diamond.position.z = 0.06 + Math.sin(elapsed * 2 + u.phase * 6) * 0.004;
            pin.scale.setScalar(base * (1 + u.hover * 0.25));

            pin.getWorldPosition(wp);
            toCam.copy(this.camera.position).sub(wp).normalize();
            const facing = n.copy(wp).normalize().dot(toCam);
            u.label.style.opacity = THREE.MathUtils.smoothstep(facing, 0.05, 0.25);
            u.label.classList.toggle("hot", u.target === 1);
        });
    }

    dispose() {
        this.group.traverse((o) => {
            if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); }
        });
    }
}