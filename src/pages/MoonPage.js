import './MoonPage.css';
import * as THREE from 'three';
import { Caption } from "../components/Caption";
import { APPS, SKILLS, EDUCATION} from "../config/panel";
import MANGA_VERT from "../shaders/manga/manga.vert.glsl?raw";
import MANGA_FRAG from "../shaders/manga/manga.frag.glsl?raw";


export class MoonPage {
  constructor(onBack) {
    this.onBack = onBack;
    this.el = document.createElement('div');
    this.el.className = 'moon-page';

    this.el.innerHTML = `
      <div class="moon-page-canvas"></div>
      <div class="moon-scroll" id="moon-scroll">
        <section class="moon-panel moon-panel-hero" data-panel="0">
          <div class="moon-panel-hint">SCROLL ↓ FOR APPS</div>
          <div class="moon-panel-hint-left" id="moon-hint-left">← SKILLS</div>
          <div class="moon-panel-hint-right" id="moon-hint-right">EDUCATION →</div>
        </section>
      </div>
    `;

    document.body.appendChild(this.el);

    this.scroll = this.el.querySelector('#moon-scroll');
    this.hero = this.el.querySelector('.moon-panel-hero');
    this.canvasWrap = this.el.querySelector('.moon-page-canvas');
    this.hint = this.el.querySelector('.moon-panel-hint');
    this.hintLeft = this.el.querySelector('#moon-hint-left');
    this.hintRight = this.el.querySelector('#moon-hint-right');

    Object.assign(this.el.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '1000',
      overflow: 'hidden',
      background: '#040405',
    });

    Object.assign(this.canvasWrap.style, {
      position: 'fixed',
      inset: '0',
      width: '100%',
      height: '100%',
      zIndex: '0',
      pointerEvents: 'auto',
    });

    Object.assign(this.scroll.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      overflowY: 'auto',
      overflowX: 'hidden',
      zIndex: '2',
      WebkitOverflowScrolling: 'touch',
    });

    Object.assign(this.hero.style, {
      position: 'relative',
      width: '100%',
      height: '100vh',
      overflow: 'hidden',
      background: 'transparent',
    });

    if (this.hint) {
      Object.assign(this.hint.style, {
        position: 'absolute',
        left: '50%',
        bottom: '18px',
        transform: 'translateX(-50%)',
        zIndex: '5',
        padding: '6px 14px',
        background: 'rgba(4,4,6,0.8)',
        border: '1.5px solid rgba(242,239,230,0.7)',
        color: '#f2efe6',
        fontFamily: 'monospace',
        fontSize: '10.5px',
        fontWeight: '700',
        letterSpacing: '0.2em',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        pointerEvents: 'auto',
      });
      this.hint.addEventListener('click', () => this.scrollToPanel(1));
    }

    if (this.hintLeft) {
      Object.assign(this.hintLeft.style, {
        position: 'absolute',
        left: '22px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: '5',
        padding: '14px 8px',
        background: 'rgba(4,4,6,0.78)',
        border: '1.5px solid rgba(242,239,230,0.65)',
        color: '#f2efe6',
        fontFamily: 'monospace',
        fontSize: '10.5px',
        fontWeight: '700',
        letterSpacing: '0.22em',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        pointerEvents: 'auto',
        writingMode: 'vertical-rl',
        boxShadow: '3px 3px 0 rgba(0,0,0,0.85)',
      });
      this.hintLeft.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openSide('skills');
      });
    }

    if (this.hintRight) {
      Object.assign(this.hintRight.style, {
        position: 'absolute',
        right: '22px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: '5',
        padding: '14px 8px',
        background: 'rgba(4,4,6,0.78)',
        border: '1.5px solid rgba(242,239,230,0.65)',
        color: '#f2efe6',
        fontFamily: 'monospace',
        fontSize: '10.5px',
        fontWeight: '700',
        letterSpacing: '0.22em',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        pointerEvents: 'auto',
        writingMode: 'vertical-rl',
        boxShadow: '-3px 3px 0 rgba(0,0,0,0.85)',
      });
      this.hintRight.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openSide('education');
      });
    }

    this.initThree();
    this.buildAppPanels();
    this.buildSidePanels();
    this.caption = new Caption();
    if (this.caption && this.caption.el) {
      this.caption.el.style.zIndex = "1300";
      this.caption.el.style.pointerEvents = "none";
    }

    this.onKeyDown = (e) => {
      if (!this.running || !this.scroll) return;
      if (e.key === 'Escape') {
        if (this.skillsPanel?.classList.contains('is-open') ||
            this.eduPanel?.classList.contains('is-open')) {
          e.stopImmediatePropagation();
          this.closeSides();
          return;
        }
      }
      const h = this.scroll.clientHeight || window.innerHeight;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        this.scroll.scrollBy({ top: h * 0.9, behavior: 'smooth' });
        e.preventDefault();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        this.scroll.scrollBy({ top: -h * 0.9, behavior: 'smooth' });
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', this.onKeyDown, true);

    this.onWheel = (e) => {
      if (!this.running || !this.scroll) return;
      if (this.skillsPanel?.classList.contains('is-open') ||
          this.eduPanel?.classList.contains('is-open')) return;
      const before = this.scroll.scrollTop;
      requestAnimationFrame(() => {
        if (this.scroll.scrollTop === before && Math.abs(e.deltaY) > 0) {
          this.scroll.scrollTop += e.deltaY;
        }
      });
    };
    this.el.addEventListener('wheel', this.onWheel, { passive: true });
  }

  scrollToPanel(i) {
    if (!this.scroll) return;
    const panels = this.scroll.querySelectorAll('.moon-panel');
    const target = panels[Math.max(0, Math.min(panels.length - 1, i))];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  buildAppPanels() {
    APPS.forEach((app, idx) => {
      const section = document.createElement('section');

      section.className =
        'moon-panel moon-panel-app ' +
        (idx % 2 === 0 ? 'is-right' : 'is-left');

      section.dataset.panel = String(idx + 1);

      Object.assign(section.style, {
        position: 'relative',
        zIndex: '3',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: 'transparent',
      });

      const bullets = app.bullets
        .map((b) => `<li>${b}</li>`)
        .join('');

      const stack = app.stack
        .map((s) => `<span>${s}</span>`)
        .join('');

      const links = app.links
        .map(
          (l) => `
            <a
              class="manga-link ${l.primary ? 'is-primary' : ''}"
              href="${l.url}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${l.label}
            </a>
          `
        )
        .join('');

      section.innerHTML = `
        <div class="manga-panel-frame">

          <div class="manga-panel-index">
            ${app.num}
          </div>

          <div class="manga-panel-sfx" aria-hidden="true">
            ${app.sfx}
          </div>

          <div class="manga-panel-content">

            <div class="manga-panel-kicker">
              ${app.kicker}
            </div>

            <h2 class="manga-panel-title">
              ${app.title}
            </h2>

            <p class="manga-panel-desc">
              ${app.desc}
            </p>

            <ul class="manga-panel-bullets">
              ${bullets}
            </ul>

            <div class="manga-panel-stack">
              ${stack}
            </div>

            <div class="manga-panel-links">
              ${links}
            </div>

          </div>
        </div>
      `;

      this.scroll.appendChild(section);
    });
  }

  buildSidePanels() {
    const skillsHtml = SKILLS.map((g) => `
      <div class="moon-skill-group">
        <div class="moon-skill-group-title">${g.group}</div>
        <div class="moon-skill-chips">
          ${g.items.map((i) => `<span>${i}</span>`).join('')}
        </div>
      </div>
    `).join('');

    const eduHtml = EDUCATION.map((e) => `
      <div class="moon-edu-item">
        <div class="moon-edu-top">
          ${e.step ? `<span class="moon-edu-step">${e.step}</span>` : ''}
          ${e.short ? `<span class="moon-edu-short">${e.short}</span>` : ''}
        </div>
        <div class="moon-edu-degree">${e.degree || ''}</div>
        <div class="moon-edu-school">${e.institution || e.school || ''}</div>
        <div class="moon-edu-meta">
          ${e.years ? `<span>${e.years}</span>` : ''}
          ${e.score ? `<span>${e.score}</span>` : ''}
          ${e.location ? `<span>${e.location}</span>` : ''}
        </div>
        ${e.summary ? `<p class="moon-edu-summary">${e.summary}</p>` : ''}
        ${e.highlights && e.highlights.length ? `
          <ul class="moon-edu-highlights">
            ${e.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    `).join('');

    // Skills — slides in from LEFT
    this.skillsPanel = document.createElement('aside');
    this.skillsPanel.className = 'moon-side-panel moon-side-left';
    this.skillsPanel.innerHTML = `
      <div class="moon-side-head">
        <div>
          <div class="moon-side-kicker">TECHNICAL TOOLKIT</div>
          <h2 class="moon-side-title">SKILLS</h2>
        </div>
        <button class="moon-side-close" type="button" aria-label="Close skills">&times;</button>
      </div>
      <p class="moon-side-desc">
        Languages, frameworks, infrastructure and 3D tooling used across my projects.
      </p>
      <div class="moon-skills-grid">${skillsHtml}</div>
    `;
    this.el.appendChild(this.skillsPanel);

    // Education — slides in from RIGHT
    this.eduPanel = document.createElement('aside');
    this.eduPanel.className = 'moon-side-panel moon-side-right';
    this.eduPanel.innerHTML = `
      <div class="moon-side-head">
        <div>
          <div class="moon-side-kicker">ACADEMIC BACKGROUND</div>
          <h2 class="moon-side-title">EDUCATION</h2>
        </div>
        <button class="moon-side-close" type="button" aria-label="Close education">&times;</button>
      </div>
      <p class="moon-side-desc">
        Formal education and academic milestones.
      </p>
      <div class="moon-edu-list">${eduHtml}</div>
    `;
    this.el.appendChild(this.eduPanel);

    [this.skillsPanel, this.eduPanel].forEach((p) => {
      p.querySelector('.moon-side-close')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeSides();
      });
      p.addEventListener('click', (e) => e.stopPropagation());
    });
  }

  openSide(which) {
    if (!this.skillsPanel || !this.eduPanel) return;
    if (which === 'skills') {
      this.skillsPanel.classList.add('is-open');
      this.eduPanel.classList.remove('is-open');
    } else if (which === 'education') {
      this.eduPanel.classList.add('is-open');
      this.skillsPanel.classList.remove('is-open');
    }
  }

  closeSides() {
    this.skillsPanel?.classList.remove('is-open');
    this.eduPanel?.classList.remove('is-open');
  }

  initThree() {
    const mount = this.canvasWrap;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h);
    this.renderer.setClearColor(0x040405, 1);
    mount.appendChild(this.renderer.domElement);

    this.uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(w * dpr, h * dpr) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uBurst: { value: 0 },
    };

    this.material = new THREE.ShaderMaterial({
      vertexShader: MANGA_VERT,
      fragmentShader: MANGA_FRAG,
      uniforms: this.uniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    quad.frustumCulled = false;
    this.scene.add(quad);

    this.clock = new THREE.Clock();
    this.running = false;
    this.rafId = null;
    this.burst = 0;

    this.onResize = () => {
      if (!this.renderer) return;
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      const ndpr = Math.min(window.devicePixelRatio, 2);
      this.renderer.setSize(nw, nh);
      this.uniforms.uResolution.value.set(nw * ndpr, nh * ndpr);
    };
    window.addEventListener('resize', this.onResize);

    this.onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      this.uniforms.uMouse.value.x += (nx - this.uniforms.uMouse.value.x) * 0.06;
      this.uniforms.uMouse.value.y += (ny - this.uniforms.uMouse.value.y) * 0.06;
    };
    window.addEventListener('pointermove', this.onPointerMove);

    this.onClick = (e) => {
      if (e.target.closest('a, button')) return;

      const anyOpen =
        this.skillsPanel?.classList.contains('is-open') ||
        this.eduPanel?.classList.contains('is-open');
      if (anyOpen) {
        if (!e.target.closest('.moon-side-panel')) {
          this.closeSides();
        }
        return;
      }

      const nx = e.clientX / window.innerWidth;
      const ny = 1.0 - e.clientY / window.innerHeight;

      const dx =
        (nx - 0.5) * (window.innerWidth / window.innerHeight);
      const dy = ny - 0.645;
      const distance = Math.hypot(dx, dy);

      if (distance < 0.24) {
        if (typeof this.onBack === 'function') {
          this.onBack();
        }
        return;
      }

      this.burst = 1.0;
    };

    this.el.addEventListener('click', this.onClick);

    this.animate = this.animate.bind(this);
  }

  animate() {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(this.animate);

    const t = this.clock.getElapsedTime();
    this.burst *= 0.88;
    this.uniforms.uTime.value = t;
    this.uniforms.uBurst.value = this.burst;

    this.renderer.render(this.scene, this.camera);
  }

  show() {
    this.el.classList.add('show');
    if (this.scroll) this.scroll.scrollTop = 0;
    this.closeSides?.();

    this.caption?.show("PRESENT DAY", "THE MOON");
    clearTimeout(this.captionTimer);
    this.captionTimer = setTimeout(() => {
      this.caption?.hide();
    }, 3000);

    if (!this.running) {
      this.running = true;
      this.clock.start();
      this.animate();
    }
  }

  hide() {
    clearTimeout(this.captionTimer);
    this.captionTimer = null;
    this.el.classList.remove('show');
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.caption?.hide();
  }

  
  dispose() {
    this.running = false;
    clearTimeout(this.captionTimer);
    this.captionTimer = null;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("keydown", this.onKeyDown, true);
    if (this.el && this.onWheel) {
      this.el.removeEventListener("wheel", this.onWheel);
    }
    if (this.el && this.onClick) {
      this.el.removeEventListener("click", this.onClick);
    }
    if (this.material) this.material.dispose();
    if (this.renderer) this.renderer.dispose();
    this.caption?.dispose();
    this.el.remove();
  }
}

export default MoonPage;