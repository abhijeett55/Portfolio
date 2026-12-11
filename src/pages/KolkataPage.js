import './KolkataPage.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class KolkataPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "kolkata-tram-theme";
    
    this.el.innerHTML = `
      <button class="tram-back-btn" id="back-btn">⏎ RETURN TO ORBIT</button>
      
      <div class="tram-title">
        <p>Scroll down or swipe up to ride the tram</p>
      </div>

      <div class="scroll-wrapper" id="scroll-wrapper">
        <div class="sticky-wrapper">
          
          <div class="sky"></div>
          <div class="howrah-bridge"></div>
          <div class="victoria-memorial"></div>
          <div class="city-fog"></div>

          <div class="tram-track-container" id="tram-track">
            
            

            <!-- Station 2: VIT Bhopal -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge vit-badge">
                    <svg viewBox="0 0 100 100">
                      <!-- Stylized VIT Academic Crest -->
                      <circle cx="50" cy="50" r="40" fill="#0a1018" stroke="#00ffcc" stroke-width="4"/>
                      <polygon points="50,20 60,45 85,45 65,60 75,85 50,70 25,85 35,60 15,45 40,45" fill="#00ffcc"/>
                    </svg>
                  </div>
                  <div>
                    <h2>VIT Bhopal</h2>
                    <h3>Master of Computer Applications</h3>
                  </div>
                </div>
                <span class="date">2024 - 2026</span>
                <p>Advanced software engineering. Specialized in Full Stack Java, Spring Boot, and cloud architectures.</p>
                <div class="grade">CGPA: 8.18 / 10</div>
              </div>
            </div>
            
            <!-- Station 1: University of Mumbai -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge mumbai-badge">
                    <svg viewBox="0 0 100 100">
                      <!-- Stylized Mumbai University Shield -->
                      <path d="M50 10 L85 25 L80 75 L50 90 L20 75 L15 25 Z" fill="#1a2a40" stroke="#ffaa00" stroke-width="4"/>
                      <path d="M40 50 Q50 30 60 50 Q50 70 40 50" fill="#ffaa00"/>
                      <rect x="45" y="70" width="10" height="10" fill="#ffaa00"/>
                    </svg>
                  </div>
                  <div>
                    <h2>University of Mumbai</h2>
                    <h3>BSc Computer Science</h3>
                  </div>
                </div>
                <span class="date">2020 - 2023</span>
                <p>Built the foundation. Learned core DBMS, DSA, and OOP. Cultivated strong backend logic.</p>
                <div class="grade">CGPA: 8.14 / 10</div>
              </div>
            </div>

            <!-- Station 3: Deccan Education Society -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge des-badge">
                    <svg viewBox="0 0 100 100">
                      <!-- Stylized Deccan Education Shield -->
                      <path d="M20 20 L80 20 L80 60 Q50 90 20 60 Z" fill="#111820" stroke="#8899aa" stroke-width="4"/>
                      <circle cx="50" cy="45" r="12" fill="#8899aa"/>
                      <rect x="45" y="60" width="10" height="15" fill="#8899aa"/>
                    </svg>
                  </div>
                  <div>
                    <h2>Deccan Education Society</h2>
                    <h3>Science & Information Tech</h3>
                  </div>
                </div>
                <span class="date">2018 - 2020</span>
                <p>Higher secondary foundation in information technology and computer science fundamentals.</p>
              </div>
            </div>

            <!-- Station 4: K.V.V English High School -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge kvv-badge">
                    <svg viewBox="0 0 100 100">
                      <!-- Stylized K.V.V English High School Crest -->
                      <path d="M50 10 L85 20 L85 55 Q50 95 15 55 L15 20 Z" fill="#101a25" stroke="#4fe3c1" stroke-width="4"/>
                      <!-- Open Book motif inside -->
                      <path d="M30 50 Q50 40 50 55 Q50 40 70 50 L70 70 Q50 60 50 75 Q50 60 30 70 Z" fill="#4fe3c1"/>
                    </svg>
                  </div>
                  <div>
                    <h2>K.V.V English High School</h2>
                    <h3>Secondary School Certificate (SSC)</h3>
                  </div>
                </div>
                <span class="date">2008 - 2018</span>
                <p>Primary & secondary education building core academic fundamentals.</p>
              </div>
            </div>

            <!-- The Vintage Train -->
            <div class="tram-train" id="tram">
              <div class="tram-car passenger">
                <div class="tram-roof"></div>
                <div class="tram-body">
                  <div class="tram-window"></div>
                  <div class="tram-window"></div>
                  <div class="tram-window"></div>
                  <div class="tram-stripe"></div>
                </div>
                <div class="tram-undercarriage"><div class="wheel"></div><div class="wheel"></div></div>
              </div>
              <div class="tram-connector"></div>
              <div class="tram-car passenger">
                <div class="tram-roof"></div>
                <div class="tram-body">
                  <div class="tram-window"></div>
                  <div class="tram-window"></div>
                  <div class="tram-window"></div>
                  <div class="tram-stripe"></div>
                </div>
                <div class="tram-undercarriage"><div class="wheel"></div><div class="wheel"></div></div>
              </div>
              <div class="tram-connector"></div>
              <div class="tram-car engine">
                <div class="tram-roof"></div>
                <div class="tram-top-lights"></div>
                <div class="tram-body">
                  <div class="tram-window"></div>
                  <div class="tram-window"></div>
                  <div class="tram-stripe"></div>
                  <div class="tram-headlight"><div class="light-beam"></div></div>
                </div>
                <div class="tram-undercarriage"><div class="wheel"></div><div class="wheel"></div></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    `;
    
    this.el.querySelector("#back-btn").addEventListener("click", onBack);
    document.body.appendChild(this.el);
  }

  initScrollAnimation() {
    const track = this.el.querySelector('#tram-track');
    const tramTrain = this.el.querySelector('#tram');
    const scrollWrapper = this.el.querySelector('#scroll-wrapper');

    setTimeout(() => {
      const trackWidth = track.scrollWidth;
      scrollWrapper.style.height = `${window.innerHeight + trackWidth}px`;

      gsap.to(track, {
        x: () => -(trackWidth - window.innerWidth + 200), 
        ease: "none",
        scrollTrigger: {
          trigger: scrollWrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 1, 
          invalidateOnRefresh: true,
          scroller: this.el, 
        }
      });

      gsap.to(tramTrain, {
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 0.15,
        ease: "sine.inOut"
      });
      
      ScrollTrigger.refresh();
    }, 100);
  }

  show() { 
    this.el.classList.add("show"); 
    this.initScrollAnimation();
  }
  
  hide() { this.el.classList.remove("show"); }
  
  dispose() { 
    ScrollTrigger.getAll().forEach(t => t.kill());
    this.el.remove(); 
  }
}