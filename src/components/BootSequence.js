import './BootSequence.css';
import { sounds } from '../config/SoundManager';

export class BootSequence {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.lineIndex = 0;
    this.shownDist = 384400;
    this.bootLines = [
        "> Initializing warp drive...",
        "> Plotting trajectory to Earth...",
        "> Syncing orbital mechanics...",
        "> Engaging atmospheric shields...",
        "> Analyzing atmospheric composition...",
        "> Locking onto target coordinates...",
        "> Re-calibrating optical sensors...",
        "> System ready. Welcome home, traveler."
    ];
  }

  init() {
    this.gate = document.createElement("div");
    this.gate.className = "boot-sequence";
    this.gate.innerHTML = `
      <div class="hud-corner tl"></div><div class="hud-corner tr"></div>
      <div class="hud-corner bl"></div><div class="hud-corner br"></div>
      <div class="hud-label hud-label-tl">TRAJECTORY // EARTH</div>
      <div class="hud-label hud-label-tr">SHIELDS // <span id="hud-shield">0%</span></div>

      <div class="float-ring ring-1">
        <svg viewBox="0 0 200 200" class="spin-reverse-slow"><circle cx="100" cy="100" r="95" stroke-dasharray="30 15 60 15" stroke-width="1.5"/></svg>
        <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="86" stroke-width="2"/></svg>
        <svg viewBox="0 0 200 200" class="spin-fast"><circle cx="100" cy="100" r="78" stroke-dasharray="2 6"/></svg>
        <svg viewBox="0 0 200 200" class="spin-slow"><circle cx="100" cy="100" r="68" stroke-dasharray="40 15 10 15" stroke-width="2"/></svg>
        <svg viewBox="0 0 200 200" class="pulse-slow">
          <rect x="75" y="75" width="50" height="50" transform="rotate(45 100 100)"/>
          <circle cx="100" cy="100" r="10"/>
        </svg>
      </div>

      <div class="float-ring ring-2">
        <svg viewBox="0 0 200 200" class="spin-slow"><circle cx="100" cy="100" r="90" stroke-dasharray="80 30" stroke-width="3"/></svg>
        <svg viewBox="0 0 200 200" class="spin-reverse-fast"><circle cx="100" cy="100" r="80" stroke-dasharray="1 8" stroke-width="2"/></svg>
        <svg viewBox="0 0 200 200" class="spin-fast"><circle cx="100" cy="100" r="65" stroke-dasharray="6 6" stroke-width="4"/></svg>
        <svg viewBox="0 0 200 200">
          <path d="M100 30v20 M100 150v20 M30 100h20 M150 100h20"/>
          <circle cx="100" cy="100" r="5" fill="#ff6a3d"/>
        </svg>
      </div>

      <div class="float-ring ring-3">
        <svg viewBox="0 0 200 200" class="spin-slow"><circle cx="100" cy="100" r="90" stroke-dasharray="40 10"/></svg>
        <svg viewBox="0 0 200 200" class="spin-reverse-fast"><circle cx="100" cy="100" r="75" stroke-dasharray="2 6" stroke-width="1.5"/></svg>
        <svg viewBox="0 0 200 200" class="pulse-fast">
          <rect x="75" y="75" width="50" height="50" transform="rotate(45 100 100)" stroke-width="2"/>
          <circle cx="100" cy="100" r="8"/>
        </svg>
      </div>


      <!-- RING 4: Hexagonal blue navigation system -->
      <div class="float-ring ring-4">
        <svg viewBox="0 0 200 200" class="spin-reverse-slow">
          <polygon points="100,8 180,54 180,146 100,192 20,146 20,54"
            class="blue-stroke" stroke-width="1.5"
            stroke-dasharray="12 8"/>
        </svg>
        <svg viewBox="0 0 200 200" class="spin-fast">
          <polygon points="100,30 160,65 160,135 100,170 40,135 40,65"
            class="orange-stroke" stroke-width="2"
            stroke-dasharray="20 10"/>
        </svg>
        <svg viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="52"
            class="blue-stroke" stroke-width="1"/>
          <path d="M100 15V45 M100 155V185 M15 100H45 M155 100H185"
            class="orange-stroke" stroke-width="3"/>
          <circle cx="100" cy="100" r="12"
            class="orange-fill"/>
        </svg>
      </div>

      <!-- RING 5: Orbital radar with blue and orange arcs -->
      <div class="float-ring ring-5">
        <svg viewBox="0 0 200 200" class="spin-slow">
          <circle cx="100" cy="100" r="92"
            class="blue-stroke" stroke-width="2"
            stroke-dasharray="100 15 25 15"/>
        </svg>
        <svg viewBox="0 0 200 200" class="spin-reverse-fast">
          <circle cx="100" cy="100" r="75"
            class="orange-stroke" stroke-width="3"
            stroke-dasharray="45 20 10 20"/>
        </svg>
        <svg viewBox="0 0 200 200" class="pulse-slow">
          <ellipse cx="100" cy="100" rx="55" ry="28"
            transform="rotate(45 100 100)"
            class="blue-stroke" stroke-width="1.5"/>
          <ellipse cx="100" cy="100" rx="55" ry="28"
            transform="rotate(-45 100 100)"
            class="orange-stroke" stroke-width="1.5"/>
          <circle cx="100" cy="100" r="7"
            class="blue-fill"/>
        </svg>
      </div>

      <!-- RING 6: Futuristic diamond reactor -->
      <div class="float-ring ring-6">
        <svg viewBox="0 0 200 200" class="spin-fast">
          <rect x="35" y="35" width="130" height="130"
            transform="rotate(45 100 100)"
            class="orange-stroke" stroke-width="2"
            stroke-dasharray="30 12"/>
        </svg>
        <svg viewBox="0 0 200 200" class="spin-reverse-slow">
          <polygon points="100,12 188,100 100,188 12,100"
            class="blue-stroke" stroke-width="2"
            stroke-dasharray="4 8"/>
        </svg>
        <svg viewBox="0 0 200 200" class="pulse-fast">
          <path d="M100 45 L155 100 L100 155 L45 100 Z"
            class="orange-stroke" stroke-width="2"/>
          <path d="M100 65 L135 100 L100 135 L65 100 Z"
            class="blue-stroke" stroke-width="2"/>
          <circle cx="100" cy="100" r="9"
            class="orange-fill"/>
        </svg>
      </div>


      <div class="hud-readout"><span id="hud-dist">384,400</span><small>KM TO TARGET</small></div>

      <div class="hud-log"></div>
      <div class="hud-prompt">Arrived...</div>
    `;

    document.body.appendChild(this.gate);

    this.screenFade = document.createElement("div");
    this.screenFade.className = "screen-fade";
    document.body.appendChild(this.screenFade);

    this.log = this.gate.querySelector(".hud-log");
    this.dist = this.gate.querySelector("#hud-dist");
    this.shield = this.gate.querySelector("#hud-shield");
    this.prompt = this.gate.querySelector(".hud-prompt");

    // Start sequence after a short delay
    setTimeout(() => this.typeNextLine(), 800);
  }

  tweenDistance(to, ms = 1500) {
    const from = this.shownDist;
    const t0 = performance.now();
    const step = (now) => {
        const k = Math.min((now - t0) / ms, 1);
        this.shownDist = from + (to - from) * k;
        this.dist.textContent = Math.round(this.shownDist).toLocaleString("en-US");
        if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  typeNextLine() {
    if (this.lineIndex < this.bootLines.length) {
        const p = document.createElement("p");
        p.textContent = this.bootLines[this.lineIndex];
        this.log.appendChild(p);
        
        sounds.play("type", { volume: 0.3 });

        this.lineIndex++;
        const pct = this.lineIndex / this.bootLines.length;
        this.shield.textContent = `${Math.round(pct * 100)}%`;
        
        this.tweenDistance(Math.round(384400 * (1 - pct)));
        
        setTimeout(() => this.typeNextLine(), 1500); 
    } else {
        setTimeout(() => {
            this.prompt.classList.add("show");
            
            // Wait 2 seconds on the "Arrived" screen, then automatically fade out
            setTimeout(() => {
                this.screenFade.classList.add("active");
                this.gate.classList.add("leaving");

                setTimeout(() => {
                    this.gate.remove();
                    
                    // Fade back in to reveal the Earth Scene
                    setTimeout(() => {
                        this.screenFade.classList.remove("active");
                        setTimeout(() => {
                            this.screenFade.remove();
                            if (this.onComplete) this.onComplete();
                        }, 1000);
                    }, 1000); 

                }, 600); 
            }, 2000); 
        }, 1000);
    }
  }
}