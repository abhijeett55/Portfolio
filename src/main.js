import "./style.css";
import { IntroScene } from "./scenes/IntroScene";
import { EarthScene } from "./scenes/EarthScene";

const intro = new IntroScene();
let earth = null;

intro.canFinish = () => earth?.ready === true;

intro.onFinish = () => {
    intro.dispose();
    earth.start();
};

intro.start();

setTimeout(() => {
    earth = new EarthScene();
}, 100);