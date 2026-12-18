import './Mumbai.css';
import { MumbaiScene } from '../scenes/MumbaiScene';

export class Mumbai {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "mumbai-rain-theme";

    this.el.innerHTML = `
      <div class="cinematic-vignette"></div>

      <div class="mumbai-hud-tag">MUMBAI · MONSOON DOWNPOUR</div>

      <!-- Black UFO silhouette back button (no circle) -->
      <button class="mumbai-ufo-back" id="back-btn" type="button" aria-label="Return to Earth" title="Return to Earth">
        <svg viewBox="0 0 64 44" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M21 17c1.2-7.5 5.6-12 11-12s9.8 4.5 11 12H21z"/>
          <ellipse cx="32" cy="20.5" rx="27" ry="7.5" fill="currentColor"/>
          <path fill="currentColor" d="M23.5 23c1.6 7 5.1 11.5 8.5 11.5S38.9 30 40.5 23h-17z"/>
        </svg>
      </button>
    `;

    document.body.appendChild(this.el);

    this.scene = new MumbaiScene(this.el, onBack);

    this.el.querySelector("#back-btn").addEventListener("click", () => {
      if (typeof onBack === "function") onBack();
    });
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }

  dispose() {
    if (this.scene) this.scene.dispose();
    this.el.remove();
  }
}

export default Mumbai;