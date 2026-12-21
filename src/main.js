import "./style.css";
import { sounds } from "./config/SoundManager";
import { IntroScene } from "./scenes/IntroScene";
import { BootSequence } from "./components/BootSequence";

sounds.load("intro", "/sounds/flash.mp3");
sounds.load("type",  "/sounds/type.mp3");
sounds.load("dive",  "/sounds/cloud.mp3");

const intro = new IntroScene();
let earth = null;

// 1. Start the 3D space background immediately
intro.start(); 

intro.canFinish = () => earth?.ready === true;
intro.onFinish = () => {
    intro.dispose();
    if (earth) earth.start();
};

// 2. Preload Earth in the background
setTimeout(async () => {
    const { EarthScene } = await import("./scenes/EarthScene");
    earth = new EarthScene();
}, 1500);

// 3. Start the HUD sequence. 
// The callback fires ONLY after the HUD fades out and reveals the scene.
new BootSequence(() => {
    // You can add any code here that should run after the boot sequence ends.
    console.log("Boot sequence finished. Entering Earth view.");
}).init();