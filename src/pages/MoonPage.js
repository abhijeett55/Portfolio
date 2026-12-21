import './MoonPage.css';
import * as THREE from 'three';
import { createMoon } from '../components/Moon';
import { createStars } from '../components/SolarSystemStar';

export class MoonPage {
  constructor(onBack) {
    this.onBack = onBack;
    this.el = document.createElement('div');
    this.el.className = 'moon-page';

    this.el.innerHTML = `
      <div class="moon-page-canvas"></div>
      <div class="moon-page-vignette"></div>

      <button class="moon-ufo-back" id="moon-back-btn" type="button" aria-label="Return to Earth" title="Return to Earth">
        <svg viewBox="0 0 64 44" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M21 17c1.2-7.5 5.6-12 11-12s9.8 4.5 11 12H21z"/>
          <ellipse cx="32" cy="20.5" rx="27" ry="7.5" fill="currentColor"/>
          <path fill="currentColor" d="M23.5 23c1.6 7 5.1 11.5 8.5 11.5S38.9 30 40.5 23h-17z"/>
        </svg>
      </button>

      <div class="moon-page-hud">
        <div class="moon-page-kicker">EARTH'S NATURAL SATELLITE</div>
        <h1 class="moon-page-title">THE MOON</h1>
        <p class="moon-page-sub">384,400 km away · tidally locked · silent witness to every tide</p>
      </div>

      <div class="moon-page-facts">
        <div class="moon-fact"><span>DIAMETER</span><strong>3,474 km</strong></div>
        <div class="moon-fact"><span>GRAVITY</span><strong>1.62 m/s²</strong></div>
        <div class="moon-fact"><span>SOLAR DAY</span><strong>29.5 Earth days</strong></div>
        <div class="moon-fact"><span>ORBIT</span><strong>27.3 days</strong></div>
      </div>
    `;

    document.body.appendChild(this.el);

    this.el.querySelector('#moon-back-btn').addEventListener('click', () => {
      if (typeof this.onBack === 'function') this.onBack();
    });

    this.initThree();
  }

  initThree() {
    const mount = this.el.querySelector('.moon-page-canvas');

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02030a);

    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 6.0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(this.renderer.domElement);

    this.stars = createStars();
    this.scene.add(this.stars);

    const sunDir = new THREE.Vector3(4.0, 1.5, 4.0).normalize();

    this.moon = createMoon({
      sunDirection: sunDir,
      position: new THREE.Vector3(0, 0, 0),
      radius: 1.75,
    });
    this.scene.add(this.moon);

    this.clock = new THREE.Clock();
    this.running = false;
    this.rafId = null;

    this.onResize = () => {
      if (!this.renderer) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', this.onResize);

    this.animate = this.animate.bind(this);
  }

  animate() {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);

    const t = this.clock.getElapsedTime();
    this.moon.rotation.y = t * 0.06;
    this.moon.userData.update(this.camera.position);
    this.stars.rotation.y += 0.00012;

    this.renderer.render(this.scene, this.camera);
  }

  show() {
    this.el.classList.add('show');
    if (!this.running) {
      this.running = true;
      this.clock.start();
      this.animate();
    }
  }

  hide() {
    this.el.classList.remove('show');
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  }

  dispose() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);

    if (this.moon && this.moon.userData && this.moon.userData.dispose) {
      this.moon.userData.dispose();
    }

    if (this.stars) {
      this.stars.traverse?.((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
    }

    if (this.renderer) this.renderer.dispose();
    this.el.remove();
  }
}

export default MoonPage;