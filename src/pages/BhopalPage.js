import './BhopalPage.css';
import { BhopalScene } from '../scenes/BhopalScene';

export class BhopalPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "bhopal-rain-theme";
    
    this.el.innerHTML = `
      <div class="cinematic-vignette"></div>
      
      <!-- The Realistic 3D Sphere Button -->
      <div class="sun-back-btn" id="back-btn" title="Return to Earth">
        <div class="sun-core"></div>
      </div>
    `;
    
    document.body.appendChild(this.el);
    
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