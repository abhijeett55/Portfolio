import "./style.css";
import { sounds } from "./utils/SoundManager";
import { IntroScene } from "./scenes/IntroScene";
import { EarthScene } from "./scenes/EarthScene";

sounds.load("intro", "/sounds/flash.mp3");
sounds.load("type",  "/sounds/type.mp3");
sounds.load("dive",  "/sounds/cloud.mp3");

const intro = new IntroScene();
let earth = null;

intro.canFinish = () => earth?.ready === true;
intro.onFinish = () => {
    intro.dispose();
    earth.start();
};

// Preload Earth in the background
setTimeout(() => {
    earth = new EarthScene();
}, 100);

// ---------- HUD boot screen ----------
const gate = document.createElement("div");
gate.className = "boot-sequence";
gate.innerHTML = `
  <div class="hud-corner tl"></div><div class="hud-corner tr"></div>
  <div class="hud-corner bl"></div><div class="hud-corner br"></div>
  <div class="hud-label hud-label-tl">TRAJECTORY // EARTH</div>
  <div class="hud-label hud-label-tr">SHIELDS // <span id="hud-shield">0%</span></div>

  <div class="hud-core">
    <svg class="ring ring-a" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" stroke-dasharray="90 14 40 14 140 14"/></svg>
    <svg class="ring ring-b" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" stroke-dasharray="200 12 20 12"/></svg>
    <svg class="ring ring-c" viewBox="0 0 200 200"><circle cx="100" cy="100" r="66" stroke-dasharray="2 6"/></svg>
    <svg class="ring ring-d" viewBox="0 0 200 200">
      <rect x="72" y="72" width="56" height="56" transform="rotate(45 100 100)"/>
      <circle cx="100" cy="100" r="9"/>
      <path d="M100 52v18M100 130v18M52 100h18M130 100h18"/>
    </svg>
    <div class="hud-readout"><span id="hud-dist">384,400</span><small>KM TO TARGET</small></div>
  </div>

  <div class="hud-log"></div>
  <div class="hud-bar"><div class="hud-bar-fill"></div></div>
  <div class="hud-prompt">TARGET LOCKED — CLICK TO ENTER ATMOSPHERE</div>
`;
document.body.appendChild(gate);

const log    = gate.querySelector(".hud-log");
const fill   = gate.querySelector(".hud-bar-fill");
const dist   = gate.querySelector("#hud-dist");
const shield = gate.querySelector("#hud-shield");
const prompt = gate.querySelector(".hud-prompt");

const bootLines = [
    "> Initializing warp drive...",
    "> Plotting trajectory to Earth...",
    "> Syncing orbital mechanics...",
    "> Engaging atmospheric shields...",
    "> System ready. Welcome home, traveler."
];

let lineIndex = 0;
let ready = false;
let started = false;
let shownDist = 384400;

function tweenDistance(to, ms = 900) {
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
        fill.style.width = `${pct * 100}%`;
        shield.textContent = `${Math.round(pct * 100)}%`;
        tweenDistance(Math.round(384400 * (1 - pct)));
        setTimeout(typeNextLine, 1000);
    } else {
        setTimeout(() => {
            ready = true;
            prompt.classList.add("show");
        }, 800);
    }
}
setTimeout(typeNextLine, 500);

// Click: unlock audio + start the intro
gate.addEventListener("click", async () => {
    if (!ready || started) return;
    started = true;
    await sounds.ctx.resume();
    gate.classList.add("leaving");
    setTimeout(() => {
        gate.remove();
        intro.start();
    }, 600);
});