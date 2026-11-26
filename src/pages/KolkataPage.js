import './KolkataPage.css';

export class KolkataPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "kolkata-diary-theme";
    
    this.el.innerHTML = `
      <div class="diary-scene">
        <div class="diary-book" id="diary-book">
          
          <div class="diary-cover">
            <div class="cover-content">
              <h2>আমার ডায়েরি</h2>
              <h1>Abhijeet Biswas</h1>
              <div class="cover-seal">AB</div>
              <p>খোলার জন্য ক্লিক করুন</p>
            </div>
          </div>

          <div class="diary-pages">
            <div class="page-left">
              <div class="page-content">
                <h3 class="page-title">Chapter I: The Foundation</h3>
                <p class="drop-cap">Entry-Level Full Stack Java Developer (MCA 2026) with hands-on experience building web applications using Java, Spring Boot, React, Angular, and TypeScript. Skilled in developing REST APIs and implementing secure authentication.</p>
                
                <h4>Academic Record</h4>
                <div class="diary-timeline">
                  <div class="d-item">
                    <strong>Vellore Institute of Technology, Bhopal</strong>
                    <span>Jul 2024 – Apr 2026 | MCA</span>
                    <p>CGPA: 8.18/10</p>
                  </div>
                  <div class="d-item">
                    <strong>University of Mumbai</strong>
                    <span>Jun 2020 – Apr 2023 | BSc CS</span>
                    <p>CGPA: 8.14/10</p>
                  </div>
                </div>
              </div>
              <div class="page-number">- 1 -</div>
            </div>

            <div class="page-right">
              <div class="page-content">
                <h3 class="page-title">Chapter II: The Build</h3>
                
                <h4>Freelance Full-Stack Engineer</h4>
                <p class="small-text">Apr 2026 – Present</p>
                <p>Developed a multi-tenant online examination platform. Optimized API data access by addressing N+1 queries, reducing response times from 30.5s to 3.9s.</p>
                
                <h4>Key Projects</h4>
                <div class="project-entry">
                  <strong>Nucleus (Code Sandbox)</strong>
                  <p>Browser-based editor using React & Spring Boot. Features WebSockets for async job processing.</p>
                </div>
                <div class="project-entry">
                  <strong>Vaultic (Cloud Storage)</strong>
                  <p>Angular & Spring Boot app with chunked uploads (2GB) and Redis caching reducing latency by 70%.</p>
                </div>
              </div>
              <div class="page-number">- 2 -</div>
            </div>
          </div>
          <div class="bookmark-ribbon"></div>
        </div>

        <button class="close-diary-btn" id="close-btn">Close Book & Return to Earth</button>
      </div>
    `;
    
    this.book = this.el.querySelector("#diary-book");
    this.closeBtn = this.el.querySelector("#close-btn");
    
    // Toggle logic: Click to open, click again to close & return
    this.book.addEventListener("click", () => {
      if (!this.book.classList.contains("open")) {
        // Open the book
        this.book.classList.add("open");
        this.closeBtn.classList.add("visible");
      } else {
        // Close the book and return
        this.closeBook(onBack);
      }
    });

    // Also allow the button to close it
    this.closeBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent triggering the book click again
      this.closeBook(onBack);
    });
    
    document.body.appendChild(this.el);
  }

  closeBook(onBack) {
    if (!this.book.classList.contains("open")) return;
    
    this.book.classList.remove("open");
    this.closeBtn.classList.remove("visible");
    
    // Wait for the CSS close animation to finish before switching scenes
    setTimeout(() => {
      onBack(); 
    }, 800); 
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { this.el.remove(); }
}