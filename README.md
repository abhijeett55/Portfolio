# 3D Interactive Developer Portfolio | Abhijeet Biswas

<p align="center">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js"/>
  <img src="https://img.shields.io/badge/GLSL-990000?style=for-the-badge&logo=opengl&logoColor=white" alt="GLSL"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white" alt="WebGL"/>
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel"/>
</p>

<p align="center">
  <strong>A cinematic 3D portfolio experience that transforms a developer's professional journey into an interactive space exploration.</strong>
</p>

<p align="center">
  <a href="https://github.com/abhijeett55/portfolio-app">GitHub Repository</a> •
  <a href="https://abhijeett55.vercel.app/">Live Demo</a> •
  <a href="https://www.linkedin.com/in/abhijeett55/">LinkedIn</a>
</p>

---

## 🚀 Overview

This project is not just another developer portfolio. It is an immersive, interactive 3D web experience designed to showcase my skills, projects, professional journey, and personality as a Full Stack Java Developer.

Built using **Three.js, Vanilla JavaScript, custom GLSL shaders, and Vite**, the portfolio takes visitors on a journey through space, allowing them to explore different chapters of my professional life through an interactive 3D Earth, a GLSL Moon, and three uniquely designed city experiences.

Instead of navigating through traditional sections, visitors explore three interactive city environments plus a manga-styled Moon portfolio — each representing a different aspect of my work.

## 🌌 The Experience

The experience begins with a **cinematic spaceship HUD boot sequence** rendered with a transparent GLSL shader — rotating dashed rings, a charging arc-reactor progress ring, radar sweep, diamond core, stars and scanlines — overlaying a live warp starfield (`IntroScene`) that accelerates into hyperspace.

After initialization, a warp transition reveals a **custom-rendered 3D Earth** with:

- Custom GLSL atmosphere and night lights
- Interactive hotspots for Mumbai, Kolkata and Bhopal
- A **GLSL Moon** on the side — clickable anywhere on its surface to open the Moon portfolio
- A **Halley-style GLSL comet** that crosses the background 15 seconds after the Earth appears, with dual dust + ion tails, curvature, filaments and sparkles
- Auto-hiding `PRESENT DAY · PLANET EARTH` caption

Visitors can interact with the globe and select hotspots to descend into individual city experiences.

---

## 🌙 The Moon — Manga Portfolio

A full-screen manga-style page inspired by *One Punch Man* cosmic ink art, combining an **Earthrise composition** with a **cratered lunar ground** and a scrollable portfolio.

### Highlights

- **GLSL Earthrise background**: procedural continents, swirling white ink clouds, typhoon swirls, halftone terminator, cross-hatching shadow side, bold ink limb contour, floating rock shards, billowing manga dust clouds, and a crater field across the lunar horizon
- **Vertical scroll stack**: six full-height app panels rendered as dark glass cards (same transparency + grain + inner frame look) overlaying the background
- **Three hero controls**:
  - `← SKILLS` on the left edge → slides the **Skills** panel in from the left
  - `EDUCATION →` on the right edge → slides the **Education** panel in from the right
  - `SCROLL ↓ FOR APPS` at bottom center → scrolls to the first app panel
- **Skills panel**: categorized chips (Languages, Frontend, Backend, Databases, DevOps & Cloud, Tools / 3D / Core)
- **Education panel**: four academic steps — MCA (VIT Bhopal), B.Sc. Computer Science (GN Khalsa), HSC (Kirti College), SSC (Kamal Vasudev Vaykola) — with years, score, location, summary and highlights
- **App panels**: Nucleus Browser IDE, 3D Interactive Portfolio, Vaultic Cloud Storage, Digital Reading Library, Test Prep Platform, HackerRank Orchestrate
- **Auto-hide caption**: `PRESENT DAY · THE MOON` types in and disappears after 3 seconds
- **Return to Earth**: click the Earth disc in the background or press `Esc`

---

## 🗺️ Explore the Three Cities

| City | Section | Experience |
|---|---|---|
| 🇮🇳 Mumbai | Projects | Monsoon downpour — 3D cityscape with GLSL rain and clickable raindrop tech tags |
| 🇮🇳 Kolkata | Education | Howrah Bridge at night — 4 interactive education slides from left to right |
| 🇮🇳 Bhopal | Projects (lake) | Upper Lake sunset — 3D boats with clickable project cards |

### 🌧️ 1. Mumbai — Monsoon Projects

A realistic aerial cityscape looking across Mumbai during a monsoon downpour, with a tilt-shift blur and a custom GLSL rain overlay.

**Highlights:**
- 3D city built from merged batched building geometries with procedural window textures, sea, temple, tree canopy, moving car lights and distant cable bridge
- Tilt-shift miniature blur in the CSS post layer (sharp mid band, blurred edges)
- **GLSL rain** in a separate transparent overlay: three parallax streak layers with wind slant, foreground splash rings, mist, and lightning flashes
- **Clickable 3D raindrops** carrying tech tags (Java, Spring Boot, Three.js, GLSL, Kafka, …) that burst with splash rings and particles when clicked
- Glass project tooltip + auto-hide caption
- Shape-only UFO back button that returns to Earth

### 🌉 2. Kolkata — Howrah Bridge Education

A night view of the Howrah Bridge with golden lamp reflections on the river, and four education slides connected to the bridge.

**Highlights:**
- Continuous truss bridge built from batched box-beam geometry: twin tower peaks, chords, X diagonals and top cross bracing
- Deck lamps + long-exposure light line + warm point lights for the classic Howrah glow
- **GLSL night sky** (purple overcast clouds, horizon haze) and **GLSL water** with planar reflection and a 12-tap vertical streak blur for golden light columns
- Far bank ghat lights, distant violet cable-stayed bridge, bank silhouettes and approach roads
- **Four numbered markers (01–04)** on the bridge — clicking a marker opens the matching education slide card and glides the camera left → right along the bridge
- First and last slides frame the start and end of the bridge
- Bottom slide nav with dots + prev/next buttons, auto-hide caption, UFO back button

### 🚤 3. Bhopal — Upper Lake Sunset & Projects

A dusk view of Upper Lake (Bhojtal) with boats gently bobbing on the water, each boat linked to a project card.

**Highlights:**
- Custom **GLSL sunset sky**: deep indigo zenith, amber horizon band, stratified clouds with warm under-lighting and distant horizon city glow
- **GLSL water** with planar reflection: multi-octave ripple normals, Fresnel grazing reflection, vertical specular shimmer
- 20 procedurally-built **hollow wooden skiff hulls** with gunwales, thwarts, oars, covered tarps, painted-wood canvas textures and wave-synced bobbing
- Distant wooded island silhouette and twinkling shoreline lights
- **Hover a boat** → warm orange emissive glow, lift, and pill tooltip
- **Click a boat** → glass project card with title, summary, highlights, stack chips and live/code links
- `Esc` or backdrop click closes the card; UFO back button returns to Earth

---

## ✨ Key Features

### 🌍 Custom 3D Earth Rendering
- Realistic Earth with Three.js and custom GLSL atmosphere
- Cloud layers and night-light textures
- Interactive hotspots for city dives

### 🌙 GLSL Moon & Comet
- Procedural Moon shader with maria, craters, normal perturbation, lighting, rim and limb darkening
- Clickable Moon surface → Moon portfolio
- GLSL comet with dual-layer tail (curved dust + straight ion), fbm filaments, twinkling sparkles and edge masking

### 🚀 Cinematic Space Experience
- Transparent GLSL spaceship HUD boot sequence over a live warp starfield
- Arc-reactor progress ring synced to boot load, radar sweep, scanlines, stars
- Fast warp → flash-free cut → Earth, with caption typewriter

### 🎬 Smooth Scene Transitions
- Custom dive controller with eased rotation spread across the dive, delayed zoom, subtle FOV punch-in
- Cloud/white entry flash mask ramping in during final approach
- Immediate Earth resume underneath during city fade-out, delayed page disposal
- Auto-hide captions

### 🎨 Advanced Graphics
- **GLSL**: sky, clouds, water reflections (planar reflection + streak blur), manga ink, moon craters, comet tail, HUD rings, rain streaks
- **Procedural geometry**: bridge beams, skiff hulls, moon craters, city textures, marker sprites
- **CSS**: tilt-shift blur, ink grain, halftone paper, glass panels, side-panel sliding

### 🔊 Custom Web Audio Engine
- Lightweight `SoundManager`
- Ambient, typing, dive and splash sound effects
- Audio fade and autoplay-safe initialization

### 📱 Responsive Design
- Responsive layouts for desktop, tablets and mobile
- Adaptive 3D canvas rendering
- Flexible CSS Grid and Flexbox

---

## 🛠️ Tech Stack

### Core Technologies

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Application logic and interactions |
| Vite | Development server and build tooling |
| Three.js | 3D rendering and scene management |
| GLSL | Custom shaders (sky, water, moon, comet, HUD, manga, rain) |
| WebGL | Hardware-accelerated graphics |
| CSS3 | Layout, glass panels, tilt-shift blur, ink styling |

### 3D Graphics & Animation

- Three.js
- GLSL custom shaders
- `vite-plugin-glsl` (`.glsl` shader imports with `?raw` / default import)
- Planar reflections via mirror cameras and render targets
- Procedural canvas textures + geometry batching
- Custom camera & dive controllers

### Audio

- Web Audio API
- Custom SoundManager

### Development & Deployment

- Git & GitHub
- npm
- Vite
- Vercel

---

## 📂 Project Structure

```text
portfolio-app/
│
├── public/
│   ├── sounds/
│   │   ├── type.mp3
│   │   ├── flash.mp3
│   │   └── dive.mp3
│   │
│   └── texture/
│       ├── earth textures
│       ├── cloud textures
│       └── night light textures
│
├── src/
│   │
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── SolarSystemStar.js
│   │   ├── Star.js
│   │   ├── Caption.js
│   │   ├── LoadingScreen.js
│   │   ├── EarthTextures.js
│   │   ├── Earth.js
│   │   ├── Hotspots.js
│   │   ├── Moon.js
│   │   ├── Comet.js
│   │   └── BootSequence.js
│   │
│   ├── config/
│   │   ├── constants.js
│   │   ├── panel.js
│   │   └── SoundManager.js
│   │
│   ├── shaders/
│   │   └── manga/
│   │       ├── manga.vert.glsl
│   │       └── manga.frag.glsl
│   │
│   ├── pages/
│   │   ├── Mumbai.js
│   │   ├── Mumbai.css
│   │   ├── Kolkata.js
│   │   ├── KolkataPage.css
│   │   ├── Bhopal.js
│   │   ├── Bhopal.css
│   │   ├── MoonPage.js
│   │   └── MoonPage.css
│   │
│   ├── scenes/
│   │   ├── IntroScene.js
│   │   ├── EarthScene.js
│   │   ├── EarthScene.css
│   │   ├── CloudDescentScene.js
│   │   ├── DiveController.js
│   │   ├── MumbaiScene.js
│   │   └── KolkataScene.js
│   │
│   ├── utils/
│   │   └── (helpers)
│   │
│   ├── main.js
│   └── style.css
│
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (Node Package Manager)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/abhijeett55/portfolio-app.git
```

### 2. Navigate to the Project Directory

```bash
cd portfolio-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### 5. Build for Production

```bash
npm run build
```

This generates optimized production assets inside the `dist/` directory.

### 6. Preview the Production Build

```bash
npm run preview
```

---

## 🔊 Audio Autoplay Policy

Modern browsers enforce autoplay restrictions to prevent websites from playing audio without user interaction.

To comply with these browser policies, the portfolio initializes audio playback only after the visitor performs an initial interaction, such as clicking or pressing a key.

This ensures that background ambient sounds, typing effects, and transition sounds work without violating browser autoplay restrictions.

---

## 🧠 Technical Highlights

Some of the interesting engineering concepts implemented in this project include:

- **3D Scene Management:** Managing multiple Three.js scenes and coordinating their rendering lifecycle.
- **Custom Shader Programming:** Using GLSL to create atmospheric glow and realistic planetary effects.
- **Camera Animation:** Implementing smooth camera movement and transitions between different spatial environments.
- **Scroll-Based Storytelling:** Synchronizing vertical scroll input with horizontal content movement using GSAP ScrollTrigger.
- **Audio Lifecycle Management:** Handling audio initialization, playback, and transitions through a reusable sound manager.
- **Responsive 3D Rendering:** Adapting the rendering experience to different viewport dimensions.
- **Modular Architecture:** Separating scenes, materials, components, utilities, and individual city experiences.

---

## 🌐 Deployment

The portfolio is deployed using **Vercel**.

Deployment workflow:

1. Push the latest code to GitHub.
2. Import the repository into Vercel.
3. Configure the Vite build settings.
4. Deploy the application.
5. Vercel automatically handles subsequent deployments when changes are pushed to the connected branch.

**Build Configuration:**

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## 🔗 Connect With Me

I'm a developer passionate about building scalable backend systems, interactive web applications, and visually engaging digital experiences.

<p align="center">
  <a href="https://github.com/abhijeett55">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="https://www.linkedin.com/in/abhijeett55/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="mailto:abhijeetavi25@gmail.com">
    <img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
  </a>
</p>

- **Name:** Abhijeet Biswas
- **GitHub:** https://github.com/abhijeett55
- **LinkedIn:** https://www.linkedin.com/in/abhijeett55/
- **Email:** abhijeetavi25@gmail.com

---

## 📜 License

This project is licensed under the **MIT License**.

You are welcome to explore the implementation and draw inspiration from the design and architecture. However, personal portfolio information, photographs, and other personal assets should not be reused without permission.

---

## 🙏 Credits & Acknowledgements

- [Three.js](https://threejs.org/) — 3D rendering and WebGL framework.
- [GSAP](https://gsap.com/) — Advanced animation and scroll-based interactions.
- [Vite](https://vite.dev/) — Modern frontend development tooling.
- [NASA](https://www.nasa.gov/) — Planetary imagery and texture references.
- [Solar System Scope](https://www.solarsystemscope.com/) — Astronomy and planetary texture resources.
- Google Fonts — Typography and visual presentation.

**UI Inspiration:** Futuristic space exploration interfaces, cinematic science-fiction HUDs, vintage newspaper layouts, and premium sports editorial storytelling.

---

<p align="center">
  <strong>Built with curiosity, creativity, and a passion for engineering. 🚀</strong>
  <br/>
  <sub>© 2026 Abhijeet Biswas. All Rights Reserved.</sub>
</p>
