import "./style.css";
import { sounds } from "./utils/SoundManager";
import { IntroScene } from "./scenes/IntroScene";
import { EarthScene } from "./scenes/EarthScene";

sounds.load("intro", "/sounds/flash.mp3");
sounds.load("type",  "/sounds/type.mp3");
sounds.load("dive",  "/sounds/cloud.mp3");

const intro = new IntroScene();
let earth = null;

intro.start(); 

intro.canFinish = () => earth?.ready === true;
intro.onFinish = () => {
    intro.dispose();
    earth.start();
};

setTimeout(() => {
    earth = new EarthScene();
}, 1500);

// ---------- HUD boot screen ----------
const gate = document.createElement("div");
gate.className = "boot-sequence";
gate.innerHTML = `
  <div class="hud-corner tl"></div><div class="hud-corner tr"></div>
  <div class="hud-corner bl"></div><div class="hud-corner br"></div>
  <div class="hud-label hud-label-tl">TRAJECTORY // EARTH</div>
  <div class="hud-label hud-label-tr">SHIELDS // <span id="hud-shield">0%</span></div>

  <!-- SCATTERED FLOATING RINGS -->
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

  <!-- CENTER READOUT (TOP CENTER) -->
  <div class="hud-readout"><span id="hud-dist">384,400</span><small>KM TO TARGET</small></div>

  <div class="hud-log"></div>
  <div class="hud-prompt">Arrived...</div>
`;

document.body.appendChild(gate);

const screenFade = document.createElement("div");
screenFade.className = "screen-fade";
document.body.appendChild(screenFade);

const log    = gate.querySelector(".hud-log");
const dist   = gate.querySelector("#hud-dist");
const shield = gate.querySelector("#hud-shield");
const prompt = gate.querySelector(".hud-prompt");

// ADDED MORE LINES TO EXTEND THE SEQUENCE
const bootLines = [
    "> Initializing warp drive...",
    "> Plotting trajectory to Earth...",
    "> Syncing orbital mechanics...",
    "> Engaging atmospheric shields...",
    "> Analyzing atmospheric composition...",
    "> Locking onto target coordinates...",
    "> Re-calibrating optical sensors...",
    "> System ready. Welcome home, traveler."
];

let lineIndex = 0;
let shownDist = 384400;

function tweenDistance(to, ms = 2000) {
    const from = shownDist;
    const t0 = performance.now();
    const step = (now) => {
        const k = Math.min((now - t0) / ms, 1);
        shownDist = from + (to - from) * k;
        dist.textContent = Math.round(shownDist).toLocaleString("en-US");
        if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function typeNextLine() {
    if (lineIndex < bootLines.length) {
        const p = document.createElement("p");
        p.textContent = bootLines[lineIndex];
        log.appendChild(p);
        
        sounds.play("type", { volume: 0.3 });

        lineIndex++;
        const pct = lineIndex / bootLines.length;
        shield.textContent = `${Math.round(pct * 100)}%`;
        
        tweenDistance(Math.round(384400 * (1 - pct)));
        
        setTimeout(typeNextLine, 2000); 
    } else {
        setTimeout(() => {
            prompt.classList.add("show");
            
            // INCREASED DELAY TO GIVE YOU TIME TO READ BEFORE FADING
            setTimeout(() => {
                screenFade.classList.add("active");
                gate.classList.add("leaving");

                setTimeout(() => {
                    gate.remove();
                    
                    setTimeout(() => {
                        screenFade.classList.remove("active");
                        setTimeout(() => screenFade.remove(), 1000);
                    }, 1500); // Increased wait in black

                }, 600); 

            }, 5000); // Increased wait before fading out
            
        }, 1000);
    }
}

setTimeout(typeNextLine, 800);