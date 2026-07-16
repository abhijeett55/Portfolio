import * as THREE from "three";

export class TestScene {

    constructor() {

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x202020);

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

        document.body.appendChild(this.renderer.domElement);

        this.cube = new THREE.Mesh(
            new THREE.BoxGeometry(),
            new THREE.MeshNormalMaterial()
        );

        this.scene.add(this.cube);

    }

    animate = () => {

        requestAnimationFrame(this.animate);

        this.cube.rotation.x += 0.01;
        this.cube.rotation.y += 0.01;

        this.renderer.render(
            this.scene,
            this.camera
        );

    }

    start() {
        this.animate();
    }

}