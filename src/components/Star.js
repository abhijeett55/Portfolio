import * as THREE from "three";
import { createStarMaterial } from "../materials/StarMaterial";

const STAR_COUNT = 5000;

// Rough stellar color temperature spread — mostly white,
// some hot blue-white, some cooler warm yellow
const COLOR_PALETTE = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xffffff),
    new THREE.Color(0xffffff),
    new THREE.Color(0xaaccff), // hot blue-white
    new THREE.Color(0xffe9c4)  // cooler warm yellow
];

export function createStars() {

    const geometry = new THREE.BufferGeometry();

    const positions = [];
    const colors = [];
    const sizes = [];
    const seeds = [];

    for (let i = 0; i < STAR_COUNT; i++) {

        positions.push(
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 200
        );

        const color = COLOR_PALETTE[
            Math.floor(Math.random() * COLOR_PALETTE.length)
        ];
        colors.push(color.r, color.g, color.b);

        // Most stars small/dim, ~5% noticeably bigger/brighter
        const isBright = Math.random() < 0.05;
        sizes.push(
            isBright
                ? THREE.MathUtils.randFloat(1.6, 2.4)
                : THREE.MathUtils.randFloat(0.5, 1.0)
        );

        seeds.push(Math.random() * Math.PI * 2);

    }

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "aColor",
        new THREE.Float32BufferAttribute(colors, 3)
    );

    geometry.setAttribute(
        "aSize",
        new THREE.Float32BufferAttribute(sizes, 1)
    );

    geometry.setAttribute(
        "aSeed",
        new THREE.Float32BufferAttribute(seeds, 1)
    );

    const material = createStarMaterial();

    return new THREE.Points(geometry, material);

}