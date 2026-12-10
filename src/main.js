import "./style.css";
import { sounds } from "./utils/SoundManager";
import { IntroScene } from "./scenes/IntroScene";

sounds.load("intro", "/sounds/flash.mp3");
sounds.load("type",  "/sounds/type.mp3");
sounds.load("dive",  "/sounds/cloud.mp3");

const intro = new IntroScene();
let earth = null;

intro.start(); 

intro.canFinish = () => earth?.ready === true;
intro.onFinish = () => {
    intro.dispose();
    if (earth) earth.start();
};

setTimeout(async () => {
    const { EarthScene } = await import("./scenes/EarthScene");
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

// Tween the distance counter
function tweenDistance(to, ms = 1500) {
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
        
        // Tween distance to 0
        tweenDistance(Math.round(384400 * (1 - pct)));
        
        // Sped up typing to 1500ms so it finishes exactly with the 12s 3D warp
        setTimeout(typeNextLine, 1500); 
    } else {
        // All lines typed, distance is 0
        setTimeout(() => {
            prompt.classList.add("show"); // Shows "Arrived..."
            
            // Wait 2 seconds on the "Arrived" screen, then automatically fade out
            setTimeout(() => {
                screenFade.classList.add("active");
                gate.classList.add("leaving");

                setTimeout(() => {
                    gate.remove();
                    
                    // Fade back in to reveal the Earth Scene
                    setTimeout(() => {
                        screenFade.classList.remove("active");
                        setTimeout(() => screenFade.remove(), 1000);
                    }, 1000); 

                }, 600); 

            }, 2000); 
            
        }, 1000);
    }
}

// Start the sequence automatically
setTimeout(typeNextLine, 800);