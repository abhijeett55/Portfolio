import * as THREE from "three";
import COMET_VERT from "../shaders/comet/comet.vert.glsl?raw";
import COMET_FRAG from "../shaders/comet/comet.frag.glsl?raw";


export function createComet({
  startPos = new THREE.Vector3(-9.5, 4.8, -15),
  endPos = new THREE.Vector3(9.5, -3.8, -15),
  appearAt = 15,
  duration = 16,
  fadeIn = 1.5,
  fadeOut = 3.0,
  tailLength = 7.5,
  tailHeight = 3.4,
  headPad = 1.3,
} = {}) {
  const group = new THREE.Group();

  const totalWidth = tailLength + headPad;
  const headUv = headPad / totalWidth;

  function makeTailMesh(layer, seed) {
    const geo = new THREE.PlaneGeometry(totalWidth, tailHeight);
    geo.translate((tailLength - headPad) / 2, 0, 0);

    const mat = new THREE.ShaderMaterial({
      vertexShader: COMET_VERT,
      fragmentShader: COMET_FRAG,
      uniforms: {
        uAlpha: { value: 0 },
        uTime: { value: 0 },
        uLayer: { value: layer },
        uSeed: { value: seed },
        uHeadUv: { value: headUv },
        uWidth: { value: totalWidth },
        uHeight: { value: tailHeight },
        uTailLen: { value: tailLength },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    return new THREE.Mesh(geo, mat);
  }

  const dustTail = makeTailMesh(0, 3.7);
  const ionTail = makeTailMesh(1, 1.2);

  ionTail.position.z = 0.25;

  const travelDir = new THREE.Vector3().subVectors(endPos, startPos);
  if (travelDir.lengthSq() < 1e-6) travelDir.set(1, 0, 0);
  travelDir.normalize();
  const tailAngle = Math.atan2(-travelDir.y, -travelDir.x);
  dustTail.rotation.z = tailAngle;
  ionTail.rotation.z = tailAngle;

  group.add(dustTail);
  group.add(ionTail);

  group.visible = false;
  group.position.copy(startPos);

  const state = { started: false, done: false };

  group.userData.update = (elapsed) => {
    if (state.done) return;

    if (elapsed < appearAt) {
      group.visible = false;
      return;
    }

    if (!state.started) {
      state.started = true;
      group.visible = true;
    }

    const t = elapsed - appearAt;

    if (t > duration + fadeOut) {
      group.visible = false;
      state.done = true;
      return;
    }

    const k = Math.min(t / duration, 1);
    group.position.lerpVectors(startPos, endPos, k);

    let alpha = 1;
    if (t < fadeIn) alpha = t / fadeIn;
    else if (t > duration) alpha = 1 - (t - duration) / fadeOut;
    alpha = Math.max(0, Math.min(1, alpha));

    dustTail.material.uniforms.uAlpha.value = alpha;
    dustTail.material.uniforms.uTime.value = t;
    ionTail.material.uniforms.uAlpha.value = alpha * 0.9;
    ionTail.material.uniforms.uTime.value = t;
  };

  group.userData.reset = () => {
    state.started = false;
    state.done = false;
    group.visible = false;
    group.position.copy(startPos);
    dustTail.material.uniforms.uAlpha.value = 0;
    dustTail.material.uniforms.uTime.value = 0;
    ionTail.material.uniforms.uAlpha.value = 0;
    ionTail.material.uniforms.uTime.value = 0;
  };

  group.userData.dispose = () => {
    dustTail.geometry.dispose();
    dustTail.material.dispose();
    ionTail.geometry.dispose();
    ionTail.material.dispose();
  };

  return group;
}