import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { TIFFLoader } from "three/addons/loaders/TIFFLoader.js";
import earthVertexShader from "../shaders/earth/earth.vert.glsl?raw";
import earthFragmentShader from "../shaders/earth/earth.frag.glsl?raw";
import cloudsVertexShader from "../shaders/earth/clouds.vert.glsl?raw";
import cloudsFragmentShader from "../shaders/earth/clouds.frag.glsl?raw";
import atmosphereVertexShader from "../shaders/earth/atmosphere.vert.glsl?raw";
import atmosphereFragmentShader from "../shaders/earth/atmosphere.frag.glsl?raw";
import "./style.css";

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping =
    THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background =
    new THREE.Color(0x000000);
const camera =
    new THREE.PerspectiveCamera(
        35,
        window.innerWidth / window.innerHeight,
        0.01,
        100
    );
camera.position.set(
    0,
    0.25,
    3.2
);

const controls =
    new OrbitControls(
        camera,
        renderer.domElement
    );
controls.enableDamping = true;
controls.dampingFactor = 0.035;
controls.enablePan = false;
controls.minDistance = 1.55;
controls.maxDistance = 8.0;
controls.rotateSpeed = 0.35;
controls.zoomSpeed = 0.6;
controls.target.set(
    0,
    0,
    0
);

const loadingManager =
    new THREE.LoadingManager();
const tiffLoader =
    new TIFFLoader(
        loadingManager
    );
const textureLoader =
    new THREE.TextureLoader(
        loadingManager
    );
const loading =
    document.createElement("div");
loading.id = "loading";
loading.innerHTML = `
    <div class="loading-title">
        EARTH
    </div>

    <div class="loading-bar">
        <div class="loading-progress"></div>
    </div>

    <div class="loading-text">
        Loading satellite data...
    </div>
`;
document.body.appendChild(loading);
const progress =
    loading.querySelector(
        ".loading-progress"
    );
const loadingText =
    loading.querySelector(
        ".loading-text"
    );

loadingManager.onProgress =
    (url, loaded, total) => {
        const percentage =
            (loaded / total) * 100;
        progress.style.width =
            `${percentage}%`;
        loadingText.textContent =
            `Loading ${loaded} / ${total}`;
    };

loadingManager.onLoad =
    () => {
        setTimeout(() => {
            loading.classList.add(
                "hidden"
            );
        }, 500);
    };


loadingManager.onError =
    (url) => {

        console.error(
            "Failed to load:",
            url
        );
    };

const texturePath =
    "/texture/";

const earthColor =
    tiffLoader.load(
        texturePath +
        "earth_color_10K.tif"
    );
earthColor.colorSpace =
    THREE.SRGBColorSpace;
earthColor.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
earthColor.wrapS =
    THREE.RepeatWrapping;
earthColor.wrapT =
    THREE.ClampToEdgeWrapping;

const cloudTexture =
    tiffLoader.load(
        texturePath +
        "earth_clouds_8K.tif"
    );
cloudTexture.colorSpace =
    THREE.NoColorSpace;
cloudTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
cloudTexture.wrapS =
    THREE.RepeatWrapping;
cloudTexture.wrapT =
    THREE.ClampToEdgeWrapping;

const nightTexture =
    tiffLoader.load(
        texturePath +
        "earth_nightlights_10K.tif"
    );

nightTexture.colorSpace =
    THREE.SRGBColorSpace;
nightTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
nightTexture.wrapS =
    THREE.RepeatWrapping;
nightTexture.wrapT =
    THREE.ClampToEdgeWrapping;

const specularTexture =
    tiffLoader.load(
        texturePath +
        "specular_map_8k.tif"
    );
specularTexture.colorSpace =
    THREE.NoColorSpace;
specularTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
specularTexture.wrapS =
    THREE.RepeatWrapping;
specularTexture.wrapT =
    THREE.ClampToEdgeWrapping;

const landOceanTexture =
    textureLoader.load(
        texturePath +
        "earth_landOcean_8K.png"
    );
landOceanTexture.colorSpace =
    THREE.NoColorSpace;
landOceanTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
landOceanTexture.wrapS =
    THREE.RepeatWrapping;
landOceanTexture.wrapT =
    THREE.ClampToEdgeWrapping;
const topographyTexture =
    textureLoader.load(
        texturePath +
        "topography_10k.png"
    );
topographyTexture.colorSpace =
    THREE.NoColorSpace;
topographyTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();
topographyTexture.wrapS =
    THREE.RepeatWrapping;
topographyTexture.wrapT =
    THREE.ClampToEdgeWrapping;

const earthGeometry =
    new THREE.SphereGeometry(
        1,
        384,
        384
    );
const sunDirection =
    new THREE.Vector3(
        4.0,
        1.5,
        4.0
    ).normalize();
const earthMaterial =
    new THREE.ShaderMaterial({
        vertexShader:
            earthVertexShader,
        fragmentShader:
            earthFragmentShader,
        uniforms: {
            uDayMap: {
                value:
                    earthColor
            },
            uNightMap: {
                value:
                    nightTexture
            },
            uSpecularMap: {
                value:
                    specularTexture
            },
            uLandOceanMap: {
                value:
                    landOceanTexture
            },
            uTopographyMap: {
                value:
                    topographyTexture
            },
            uCloudMap: {
                value:
                    cloudTexture
            },
            uSunDirection: {
                value:
                    sunDirection
            },
            uCameraPosition: {
                value:
                    camera.position
            },
            uTime: {
                value: 0
            },
            uTopographyStrength: {
                value: 0.003
            },
            uOceanSpecularStrength: {
                value: 1.2
            },
            uNightLightStrength: {
                value: 2.2
            },
            uCloudShadowStrength: {
                value: 0.55
            }
        },
        side:
            THREE.FrontSide
    });

const earth =
    new THREE.Mesh(
        earthGeometry,
        earthMaterial
    );
scene.add(earth);
const cloudGeometry =
    new THREE.SphereGeometry(
        1.012,
        256,
        256
    );

const cloudMaterial =
    new THREE.ShaderMaterial({
        vertexShader:
            cloudsVertexShader,
        fragmentShader:
            cloudsFragmentShader,
        uniforms: {
            uCloudMap: {
                value:
                    cloudTexture
            },
            uSunDirection: {
                value:
                    sunDirection
            },
            uCameraPosition: {
                value:
                    camera.position
            },
            uTime: {
                value: 0
            }
        },
        transparent: true,
        depthWrite: false,
        side:
            THREE.FrontSide
    });

const clouds =
    new THREE.Mesh(
        cloudGeometry,
        cloudMaterial
    );
scene.add(clouds);
const atmosphereGeometry =
    new THREE.SphereGeometry(
        1.035,
        256,
        256
    );

const atmosphereMaterial =
    new THREE.ShaderMaterial({

        vertexShader:
            atmosphereVertexShader,
        fragmentShader:
            atmosphereFragmentShader,
        uniforms: {
            uSunDirection: {
                value:
                    sunDirection
            },
            uCameraPosition: {
                value:
                    camera.position
            }
        },
        transparent: true,
        blending:
            THREE.AdditiveBlending,
        depthWrite: false,
        side:
            THREE.BackSide
    });

const atmosphere =
    new THREE.Mesh(
        atmosphereGeometry,
        atmosphereMaterial
    );
scene.add(atmosphere);
const sun =
    new THREE.Object3D();
sun.position.copy(
    sunDirection
);
scene.add(sun);
const clock =
    new THREE.Clock();
function animate() {
    requestAnimationFrame(
        animate
    );
    const elapsed =
        clock.getElapsedTime();
    earth.rotation.y =
        elapsed * 0.015;
    clouds.rotation.y =
        elapsed * 0.018;
    atmosphere.rotation.y =
        earth.rotation.y;
    earthMaterial.uniforms
        .uCameraPosition.value.copy(
            camera.position
        );
    cloudMaterial.uniforms
        .uCameraPosition.value.copy(
            camera.position
        );
    atmosphereMaterial.uniforms
        .uCameraPosition.value.copy(
            camera.position
        );
    earthMaterial.uniforms
        .uTime.value =
            elapsed;
    cloudMaterial.uniforms
        .uTime.value =
            elapsed;
    controls.update();
    renderer.render(
        scene,
        camera
    );
}

animate();

window.addEventListener(
    "resize",
    () => {
        camera.aspect =
            window.innerWidth /
            window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio,
                2
            )
        );
    }
);