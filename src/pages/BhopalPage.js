import './BhopalPage.css';
import { BhopalScene } from '../scenes/BhopalScene';

export class BhopalPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "bhopal-rain-theme";
    
    // Removed the text overlays completely
    this.el.innerHTML = `
      <div class="cinematic-vignette"></div>
      <button class="cyber-exit-btn" id="back-btn">
        <span class="blink-dot"></span> Back
      </button>
    `;
    
    document.body.appendChild(this.el);
    
    // Initialize 3D Rain Scene
    this.scene = new BhopalScene(this.el, onBack);
    
    this.el.querySelector("#back-btn").addEventListener("click", onBack);
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { 
    if (this.scene) this.scene.dispose();
    this.el.remove(); 
  }
}