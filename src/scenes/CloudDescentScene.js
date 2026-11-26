import * as THREE from 'three';
import vert from '../shaders/cloud/cloudDive.vert.glsl?raw';
import frag from '../shaders/cloud/cloudDive.frag.glsl?raw';

export class CloudDescentScene {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.geometry = new THREE.PlaneGeometry(2, 2);
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthTest: false,
      uniforms: {
        uProgress: { value: 0 },
        uOpacity: { value: 0 },
        uRes: { value: new THREE.Vector2() },
      },
    });
    this.scene.add(new THREE.Mesh(this.geometry, this.material));
    this.resize();
  }

  resize() {
    this.renderer.getDrawingBufferSize(this.material.uniforms.uRes.value);
  }

  // t = 0..1 progress of the dive
  render(t) {
    // fade in over the first 25%, fade out over the last 20%
    const opacity =
      THREE.MathUtils.smoothstep(t, 0.0, 0.25) *
      (1 - THREE.MathUtils.smoothstep(t, 0.8, 1.0));
    if (opacity <= 0.001) return;

    const u = this.material.uniforms;
    u.uProgress.value = t * t * (3 - 2 * t);
    u.uOpacity.value = opacity;

    const prev = this.renderer.autoClear;
    this.renderer.autoClear = false;
    this.renderer.clearDepth();
    this.renderer.render(this.scene, this.camera);
    this.renderer.autoClear = prev;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}