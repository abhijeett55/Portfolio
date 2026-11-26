import './BhopalPage.css';
import bhopalImg from '../assets/Bhopal.jpg';

export class BhopalPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "city-page";
    this.el.innerHTML = `
      <button class="city-back">← Back to Earth</button>
      <h1 class="city-title">Bhopal</h1>
      <div class="city-content" style="padding: 2rem; width: 100%; max-width: 500px;">
        <p style="margin-top:0; color:#00d2ff; text-align:center;">My Arsenal</p>
        
        <div class="skills-grid">
          <span class="skill-tag">JavaScript</span>
          <span class="skill-tag">React</span>
          <span class="skill-tag">Three.js</span>
          <span class="skill-tag">Node.js</span>
          <span class="skill-tag">CSS3</span>
          <span class="skill-tag">Vite</span>
          <span class="skill-tag">Git</span>
          <span class="skill-tag">UI/UX</span>
        </div>

        <p style="text-align:center; font-size:0.95rem; color:#ccc; margin-top:2rem;">
          Ready to build something amazing together?
        </p>

        <div class="contact-actions">
          <!-- Replace # with your actual links -->
          <a href="#" class="btn-primary">Download Resume</a>
          <a href="#" class="btn-secondary">Contact Me</a>
        </div>
      </div>
    `;
    this.el.querySelector(".city-back").addEventListener("click", onBack);
    document.body.appendChild(this.el);
    this.el.style.setProperty('--bg-image', `url('${bhopalImg}')`);
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { this.el.remove(); }
}