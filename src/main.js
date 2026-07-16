import "./style.css";
// import { TestScene } from "./scenes/TestScene";

// const scene = new TestScene();
// scene.start();
import { IntroScene } from "./scenes/IntroScene";
import { EarthScene } from "./scenes/EarthScene";

import { preloadEarth } from "./loaders/AssetLoader";


preloadEarth();

const intro = new IntroScene();

intro.onFinish = () => {

    intro.dispose();

    const earth = new EarthScene();

    earth.start();

};

intro.start();
