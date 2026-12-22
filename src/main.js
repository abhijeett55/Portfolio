import "./style.css";
import { sounds } from "./config/SoundManager";
import { IntroScene } from "./scenes/IntroScene";
import { BootSequence } from "./components/BootSequence";

sounds.load("intro", "/sounds/flash.mp3");
sounds.load("type",  "/sounds/type.mp3");
sounds.load("dive",  "/sounds/cloud.mp3");
sounds.load("dive",  "/sounds/moon.mp3");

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


new BootSequence(() => {
    console.log("Boot sequence finished. Entering Earth view.");
}).init();