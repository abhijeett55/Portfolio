import './KolkataPage.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class KolkataPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "kolkata-tribute-theme";
    
    this.el.innerHTML = `
      <!-- The scrollable wrapper -->
      <div class="scroll-container" id="scroll-container">
        
        <!-- The sticky container that stays on screen -->
        <div class="sticky-container">
          
          <!-- FIXED UI OVERLAYS -->
          <div class="fixed-ui">
            <div class="top-left">
              <span class="logo">AB<span class="accent">.</span></span>
              <div class="sub-nav">FULL STACK JAVA DEVELOPER • MCA 2026</div>
            </div>
            
            <div class="top-right">
              <span class="slide-counter"><span id="current-slide">01</span> / 05</span>
              <span class="section-name" id="section-name">INTRO</span>
            </div>

            <div class="side-text left-side">THE JOURNEY</div>
            <div class="side-text right-side">ABHIJEET BISWAS</div>

            <div class="bottom-nav">
              <div class="progress-bar" id="progress-bar">
                <div class="dash active"></div>
                <div class="dash"></div>
                <div class="dash"></div>
                <div class="dash"></div>
                <div class="dash"></div>
              </div>
              <div class="scroll-hint">SCROLL TO MOVE ACROSS <span>→</span></div>
            </div>
          </div>

          <!-- HORIZONTAL TRACK -->
          <div class="track" id="track">
            
            <!-- SLIDE 1: INTRO -->
            <section class="panel intro-panel" data-section="INTRO">
              <h2 class="pre-title accent">HELLO, I AM</h2>
              <h1 class="huge-text">
                ABHIJEET<br>
                <span class="outline-text">BISWAS</span>
              </h1>
              <p class="intro-desc">
                An Entry-Level Full Stack Java Developer building scalable, secure, and high-performance web applications. 
                Scroll sideways through the journey.
              </p>
            </section>

            <!-- SLIDE 2: EDUCATION -->
            <section class="panel" data-section="EDUCATION">
              <h2 class="pre-title">THE FOUNDATION</h2>
              <h1 class="huge-text accent-green">ACADEMIA</h1>
              
              <div class="stats-grid">
                <div class="stat-box">
                  <h3>VIT BHOPAL</h3>
                  <p class="stat-number">8.18</p>
                  <p class="stat-label">MCA CGPA</p>
                  <p class="stat-desc">Master of Computer Applications<br>2024 – 2026</p>
                </div>
                <div class="stat-box">
                  <h3>MUMBAI UNIV</h3>
                  <p class="stat-number">8.14</p>
                  <p class="stat-label">BSc CGPA</p>
                  <p class="stat-desc">Computer Science<br>2020 – 2023</p>
                </div>
              </div>
            </section>

            <!-- SLIDE 3: EXPERIENCE -->
            <section class="panel" data-section="EXPERIENCE">
              <h2 class="pre-title">THE CRAFT</h2>
              <h1 class="huge-text accent-red">FREELANCE</h1>
              
              <div class="content-block">
                <h3 class="block-title">Full-Stack Engineer <span class="date">(2026 - Present)</span></h3>
                <p class="block-text">
                  Developed a multi-tenant online examination platform handling institutes, branches, and students.
                  Implemented role-based access control (RBAC) and secure session handling using Spring Security.
                </p>
                
                <div class="massive-stat">
                  <span class="stat-number accent-gold">87%</span>
                  <span class="stat-label">FASTER API RESPONSE</span>
                </div>
                <p class="small-text">Reduced teacher examination-list response times from 30.5s to 3.9s by optimizing N+1 queries and database round trips.</p>
              </div>
            </section>

            <!-- SLIDE 4: PROJECTS -->
            <section class="panel" data-section="PROJECTS">
              <h2 class="pre-title">THE MASTERPIECES</h2>
              <h1 class="huge-text">PROJECTS</h1>
              
              <div class="projects-grid">
                <div class="project-card">
                  <h3>NUCLEUS</h3>
                  <p class="tech-stack">React • Spring Boot • MongoDB</p>
                  <p class="block-text">Browser-based code editor supporting multi-file projects. Integrated WebSockets for real-time async job processing.</p>
                  <a href="https://nucleus-green.vercel.app/" target="_blank" class="project-link">VIEW PROJECT →</a>
                </div>
                <div class="project-card">
                  <h3>VAULTIC</h3>
                  <p class="tech-stack">Angular • Spring Boot • MinIO</p>
                  <p class="block-text">Cloud storage interface with chunked uploads tested to 2GB. Used Redis caching to reduce lookup latency by 70%.</p>
                  <a href="https://vaultic-abhijeett55.vercel.app/" target="_blank" class="project-link">VIEW PROJECT →</a>
                </div>
              </div>
            </section>

            <!-- SLIDE 5: CONTACT -->
            <section class="panel" data-section="CONTACT">
              <h2 class="pre-title">THE NEXT CHAPTER</h2>
              <h1 class="huge-text accent-green">CONNECT</h1>
              
              <div class="contact-info">
                <p class="block-text">Currently seeking new opportunities to build next-generation web experiences.</p>
                
                <div class="contact-links">
                  <a href="mailto:abhijeetavi25@gmail.com" class="contact-btn">EMAIL ME</a>
                  <a href="https://www.linkedin.com/in/abhijeett55/" target="_blank" class="contact-btn outline">LINKEDIN</a>
                </div>
                
                <p class="small-text" style="margin-top: 2rem;">+91-8104166968 • abhijeetavi25@gmail.com</p>
              </div>

              <button class="exit-btn" id="exit-btn">FOLD & RETURN TO EARTH</button>
            </section>

          </div>
        </div>
      </div>
    `;
    
    this.el.querySelector("#exit-btn").addEventListener("click", onBack);
    document.body.appendChild(this.el);
  }

  initHorizontalScroll() {
    // Kill previous triggers if they exist
    ScrollTrigger.getAll().forEach(t => t.kill());

    const track = this.el.querySelector('#track');
    const panels = gsap.utils.toArray('.panel', this.el);
    const dashes = gsap.utils.toArray('.dash', this.el);
    const currentSlideText = this.el.querySelector('#current-slide');
    const sectionNameText = this.el.querySelector('#section-name');

    // Calculate scroll distance (Total width of track - viewport width)
    const totalScrollWidth = track.scrollWidth - window.innerWidth;

    // Animate the track horizontally as the user scrolls vertically
    gsap.to(track, {
      x: () => -totalScrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: this.el,
        start: "top top",
        end: () => `+=${totalScrollWidth}`,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const activeIndex = Math.min(
            Math.floor(progress * panels.length),
            panels.length - 1
          );
          
          dashes.forEach((dash, i) => dash.classList.toggle('active', i === activeIndex));

          if (panels[activeIndex]) {
            currentSlideText.innerText = `0${activeIndex + 1}`;
            sectionNameText.innerText = panels[activeIndex].getAttribute('data-section');
          }
        }
      }
    });
  }

  show() { 
    this.el.classList.add("show"); 
    // Wait for the DOM to be fully rendered, then initialize scroll
    setTimeout(() => {
      this.initHorizontalScroll();
      ScrollTrigger.refresh();
    }, 100);
  }
  
  hide() { this.el.classList.remove("show"); }
  
  dispose() { 
    ScrollTrigger.getAll().forEach(t => t.kill());
    this.el.remove(); 
  }
}