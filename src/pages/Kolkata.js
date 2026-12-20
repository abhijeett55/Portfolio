import './Kolkata.css';
import { KolkataScene } from '../scenes/KolkataScene';

export class Kolkata {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "kolkata-night-theme";

    this.el.innerHTML = `
      <div class="kolkata-vignette"></div>

      <div class="kolkata-hud-tag">KOLKATA · HOWRAH BRIDGE</div>

      <!-- Black UFO silhouette back button -->
      <button class="kolkata-ufo-back" id="back-btn" type="button" aria-label="Return to Earth" title="Return to Earth">
        <svg viewBox="0 0 64 44" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M21 17c1.2-7.5 5.6-12 11-12s9.8 4.5 11 12H21z"/>
          <ellipse cx="32" cy="20.5" rx="27" ry="7.5" fill="currentColor"/>
          <path fill="currentColor" d="M23.5 23c1.6 7 5.1 11.5 8.5 11.5S38.9 30 40.5 23h-17z"/>
        </svg>
      </button>
    `;

    document.body.appendChild(this.el);

    this.scene = new KolkataScene(this.el, onBack);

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

export default Kolkata;