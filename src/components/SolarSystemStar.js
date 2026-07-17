import * as THREE from "three";
import { createSolarStarMaterial } from "../materials/SolarStarMaterial";

//---------------------------------------------------
// Random point on a sphere shell (uniform distribution)
// radiusMin/radiusMax gives stars some depth instead of
// sitting on a single flat shell
//---------------------------------------------------

function randomSpherePoint(radiusMin, radiusMax) {

    const u = Math.random();
    const v = Math.random();

    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    const radius = THREE.MathUtils.lerp(
        radiusMin,
        radiusMax,
        Math.random()
    );

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    return [x, y, z];

}

//---------------------------------------------------
// Rough stellar color temperature spread — mostly
// white, some hot blue-white, some cooler warm yellow
//---------------------------------------------------

const COLOR_PALETTE = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xffffff),
    new THREE.Color(0xffffff),
    new THREE.Color(0xcfe0ff), // cool blue-white
    new THREE.Color(0xfff2d0)  // warm faint yellow
];

//---------------------------------------------------
// Create the starfield
//---------------------------------------------------

export function createStars({
    count = 1200,
    radiusMin = 80,
    radiusMax = 200
} = {}) {

    const geometry = new THREE.BufferGeometry();

    const positions = [];
    const colors = [];
    const sizes = [];
    const seeds = [];

    for (let i = 0; i < count; i++) {

        const [x, y, z] = randomSpherePoint(radiusMin, radiusMax);
        positions.push(x, y, z);

        const color = COLOR_PALETTE[
            Math.floor(Math.random() * COLOR_PALETTE.length)
        ];
        colors.push(color.r, color.g, color.b);

        // Most stars small/faint, a few noticeably bigger/brighter
        const isBright = Math.random() < 0.05;
        const size = isBright
            ? THREE.MathUtils.randFloat(4.0, 6.5)
            : THREE.MathUtils.randFloat(1.2, 2.5);

        sizes.push(size);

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

    const material = createSolarStarMaterial();

    const points = new THREE.Points(geometry, material);

    return points;

}