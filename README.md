# 🌍 3D Interactive Developer Portfolio | Abhijeet Biswas

<p align="center">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js"/>
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP"/>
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

Built using **Three.js, Vanilla JavaScript, GSAP, and custom GLSL shaders**, the portfolio takes visitors on a journey through space, allowing them to explore different chapters of my professional life through an interactive 3D Earth.

Instead of navigating through traditional sections, visitors explore three uniquely designed cities, each representing a different aspect of my portfolio.

## 🌌 The Experience

The experience begins with a cinematic spaceship HUD boot sequence, creating the feeling of initializing a futuristic space mission.

After the initialization sequence, the spaceship performs a warp transition through space, eventually revealing a custom-rendered 3D Earth.

Visitors can interact with the globe and select different geographical hotspots to descend into individual city experiences.

### 🗺️ Explore the Three Cities

| City | Section | Experience |
|---|---|---|
| 🇮🇳 Mumbai | Projects | Vintage newspaper-inspired editorial interface |
| 🇮🇳 Kolkata | About & Journey | Horizontal scrolling sports-editorial storytelling |
| 🇮🇳 Bhopal | Skills & Contact | Futuristic cyberpunk holographic terminal |

### 📰 1. Mumbai — Projects

A vintage newspaper-inspired interface presenting my software development projects.

**Highlights:**
- Multi-column broadsheet newspaper layout.
- Editorial typography and Marathi-inspired headlines.
- Project descriptions and technology information.
- Custom 3D page-turn animation.
- Interactive navigation to return to the Earth experience.

### 🏙️ 2. Kolkata — About & Journey

An immersive horizontal-scrolling storytelling experience inspired by premium sports editorial websites and athlete profile presentations.

**Highlights:**
- GSAP ScrollTrigger-powered horizontal navigation.
- Pinned scrolling sections.
- Oversized typography and editorial layouts.
- Animated transitions and visual storytelling.
- A presentation of my background, journey, and professional interests.

### 💻 3. Bhopal — Skills & Contact

A futuristic cyberpunk-inspired interface designed as a holographic computer terminal.

**Highlights:**
- Neon-inspired visual design.
- Glowing grid effects and futuristic elements.
- Interactive technology and skill tags.
- Terminal-inspired UI components.
- Direct contact and social profile links.

---

## ✨ Key Features

### 🌍 Custom 3D Earth Rendering
- Realistic Earth visualization using Three.js.
- Custom GLSL shaders for atmospheric scattering and glow.
- Cloud layers and night-light textures.
- Interactive camera and scene controls.
- Custom geographical hotspots.

### 🚀 Cinematic Space Experience
- Custom spaceship HUD boot sequence.
- Animated mechanical rings and futuristic interface elements.
- Dynamic text typing animations.
- Simulated distance and navigation calculations.
- Cinematic warp and camera transitions.

### 🎬 Smooth Scene Transitions
- Custom camera controller.
- Smooth camera movement from outer space to the Earth.
- Cloud descent animations.
- Seamless transitions between 3D scenes and 2D city interfaces.

### 🎨 Advanced Animations
- GSAP-powered animation timelines.
- ScrollTrigger-based horizontal storytelling.
- Custom page-turn animations.
- CSS transitions and interactive UI effects.

### 🔊 Custom Web Audio Engine
- Lightweight custom `SoundManager` class.
- Background ambient audio.
- Typing and interaction sound effects.
- Transition and warp sound effects.
- Audio fade-in and fade-out controls.
- Browser-compatible audio initialization.

### 📱 Responsive Design
- Responsive layouts for desktop, tablets, and mobile devices.
- Adaptive 3D canvas rendering.
- Flexible CSS Grid and Flexbox layouts.
- Responsive typography and navigation.

---

## 🛠️ Tech Stack

### Core Technologies

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Application logic and interactions |
| Vite | Development server and build tooling |
| Three.js | 3D rendering and scene management |
| GSAP | Animation and timeline management |
| WebGL | Hardware-accelerated graphics |

### Frontend & Styling

- HTML5
- CSS3
- CSS Grid
- Flexbox
- CSS Custom Properties
- Responsive Design
- Google Fonts

### 3D Graphics & Animation

- Three.js
- GLSL Custom Shaders
- WebGL
- `vite-plugin-glsl`
- GSAP ScrollTrigger
- Custom Camera Controllers

### Audio

- Web Audio API
- Custom SoundManager
- Audio fade and transition management

### Development & Deployment

- Git & GitHub
- npm
- Vite
- Vercel

---

## 📸 Screenshots & Preview

> Add your actual project screenshots or a GIF recording to showcase the experience.

### Space Boot Sequence
<!-- Replace with your actual screenshot -->
![Space Boot Sequence](https://via.placeholder.com/1200x600/05080f/4fe3c1?text=Space+Boot+Sequence)

### Interactive 3D Earth
<!-- Replace with your actual screenshot -->
![Interactive Earth](https://via.placeholder.com/1200x600/05080f/4fe3c1?text=Interactive+3D+Earth)

### Mumbai — Projects
<!-- Replace with your actual screenshot -->
![Mumbai Projects](https://via.placeholder.com/1200x600/05080f/4fe3c1?text=Mumbai+Projects+Interface)

### Kolkata — About & Journey
<!-- Replace with your actual screenshot -->
![Kolkata Journey](https://via.placeholder.com/1200x600/05080f/4fe3c1?text=Kolkata+Journey)

### Bhopal — Skills & Contact
<!-- Replace with your actual screenshot -->
![Bhopal Terminal](https://via.placeholder.com/1200x600/05080f/4fe3c1?text=Bhopal+Cyberpunk+Terminal)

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
│   │   └── Caption.js
│   │
│   ├── config/
│   │   └── constants.js
│   │
│   ├── materials/
│   │   └── custom shaders
│   │
│   ├── pages/
│   │   ├── Mumbai.js
│   │   ├── Kolkata.js
│   │   └── Bhopal.js
│   │
│   ├── scenes/
│   │   ├── IntroScene.js
│   │   ├── EarthScene.js
│   │   └── CloudDescent.js
│   │
│   ├── utils/
│   │   └── SoundManager.js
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
