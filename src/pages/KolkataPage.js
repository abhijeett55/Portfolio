import './KolkataPage.css';

export class KolkataPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "kolkata-tram-theme";
    
    this.el.innerHTML = `
      <button class="tram-back-btn" id="back-btn">⏎ RETURN TO ORBIT</button>
      
      <div class="drag-hint">
        <span>←</span> Drag Left / Right to ride the tram <span>→</span>
      </div>

      <div class="scroll-wrapper">
        <div class="track-content">
          
          <div class="sky"></div>
          <div class="howrah-bridge"></div>
          <div class="victoria-memorial"></div>
          <div class="city-fog"></div>

          <div class="tram-track-container" id="tram-track">
            
            <!-- Station 1 -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge vit-badge">
                    <svg viewBox="0 0 100 100">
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
            
            <!-- Station 2 -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge mumbai-badge">
                    <svg viewBox="0 0 100 100">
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

            <!-- Station 3 -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge des-badge">
                    <svg viewBox="0 0 100 100">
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

            <!-- Station 4 -->
            <div class="station">
              <div class="station-pole"></div>
              <div class="station-card">
                <div class="edu-header">
                  <div class="institution-badge kvv-badge">
                    <svg viewBox="0 0 100 100">
                      <path d="M50 10 L85 20 L85 55 Q50 95 15 55 L15 20 Z" fill="#101a25" stroke="#4fe3c1" stroke-width="4"/>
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

            <!-- The Realistic Vintage Train -->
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
                  
                  <div class="steam-container">
                    <div class="steam"></div>
                    <div class="steam"></div>
                    <div class="steam"></div>
                    <div class="steam"></div>
                  </div>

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
    
    this.initDragToScroll();
  }

  initDragToScroll() {
    const slider = this.el; 
    
    let isDown = false;
    let startX;
    let scrollLeft;

    // FIX 1: Add e.preventDefault() to stop text selection
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      slider.style.cursor = 'grabbing';
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      e.preventDefault(); // Stops the browser from trying to drag the div like an image
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2; 
      slider.scrollLeft = scrollLeft - walk;
    });
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { this.el.remove(); }
}