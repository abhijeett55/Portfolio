import './MumbaiPage.css';

export class MumbaiPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "city-page mumbai-newspaper-theme";
    
    this.el.innerHTML = `
      <div class="newspaper-wrapper">
        <div class="newspaper-fullscreen">
          
          <!-- MASTHEAD -->
          <header class="np-header">
            <div class="np-header-top">
              <span>VOL. १ | मुंबई आवृत्ती</span>
              <span>FULL STACK JAVA DEVELOPER</span>
              <span>अंदाजे. 2026</span>
            </div>
            <h1 class="np-title">The Dev Times</h1>
            <div class="np-header-bottom">
              <span>"ALL THE CODE THAT'S FIT TO PRINT"</span>
              <span>PRICE: 1 CLICK</span>
            </div>
          </header>

          <!-- MAIN MULTI-COLUMN ARTICLE BODY -->
          <div class="np-body">
            
            <!-- FULL WIDTH HEADLINE -->
            <h2 class="np-headline">DEVELOPER OPTIMIZES API RESPONSE TIME BY 87% IN MULTI-TENANT PLATFORM</h2>
            <h3 class="np-subheadline">Abhijeet Biswas Builds Scalable, Secure Solutions Using Java, Spring Boot, and React</h3>

            <!-- THE FLOWING COLUMNS -->
            <div class="np-columns">
              
              <p class="np-lead">Abhijeet Biswas, a Full Stack Java Developer, has successfully deployed a comprehensive multi-tenant online examination platform for educational institutes, branches, teachers, and students.</p>
              
              <p>Using a robust stack of Java 17/21, Spring Boot, and React/Angular, Abhijeet developed responsive dashboards and integrated frontend components with secure REST APIs. The system handles complex workflows including student management, examination scheduling, and real-time results.</p>
              
              <div class="np-pull-quote">
                "Optimized API data access reduced teacher examination-list response times from 30.5 seconds to just 3.9 seconds."
              </div>

              <p>By addressing N+1 queries and unnecessary database round trips, the application achieved massive performance gains. Security was paramount, implementing role-based access control (RBAC), provider-level data isolation, and secure session handling using Spring Security.</p>
              
              <h4 class="np-section-title">THE PROJECT ARCHIVES</h4>
              <p>Two major projects highlight the portfolio. The first is <a href="https://nucleus-green.vercel.app/" target="_blank">Nucleus</a>, a browser-based code sandbox built with React and Spring Boot, utilizing WebSockets for real-time asynchronous job processing and containerized execution.</p>
              
              <p>The second is <a href="https://vaultic-abhijeett55.vercel.app/" target="_blank">Vaultic</a>, an Angular and Spring Boot cloud storage application. It features asynchronous multipart chunked uploads using MinIO (tested up to 2GB) and uses Redis caching to reduce metadata lookup latency by 70%.</p>

              <h4 class="np-section-title">TECHNICAL ARSENAL</h4>
              <p><strong>Languages:</strong> Java, JavaScript, TypeScript, SQL, Python.</p>
              <p><strong>Backend:</strong> Java 17/21, Spring Boot, Spring MVC, Spring Security, RESTful APIs, GraphQL, Spring Data JPA, Hibernate, JWT.</p>
              <p><strong>Frontend:</strong> React, Angular, HTML5, CSS3, RxJS.</p>
              <p><strong>DevOps:</strong> PostgreSQL, MongoDB, Redis, Apache Kafka, Docker, GitHub Actions, Linux.</p>

              <h4 class="np-section-title">ACADEMIC RECORD</h4>
              <p><strong>Vellore Institute of Technology, Bhopal</strong> (Jul 2024 – Apr 2026)<br>MCA | CGPA: 8.18/10</p>
              <p><strong>University of Mumbai, Mumbai</strong> (Jun 2020 – Apr 2023)<br>BSc Computer Science | CGPA: 8.14/10</p>

              <h4 class="np-section-title">CLASSIFIEDS & CONTACT</h4>
              <p>Currently seeking new opportunities. Connect via:</p>
              <ul class="np-contact-list">
                <li><strong>Email:</strong> <a href="mailto:abhijeetavi25@gmail.com">abhijeetavi25@gmail.com</a></li>
                <li><strong>Phone:</strong> +91-8104166968</li>
                <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/abhijeett55/" target="_blank">/in/abhijeett55</a></li>
                <li><strong>GitHub:</strong> <a href="https://github.com/abhijeett55" target="_blank">/abhijeett55</a></li>
                <li><strong>LeetCode:</strong> 1626 Rating</li>
                <li><strong>Codeforces:</strong> 1025 Rating</li>
              </ul>

            </div>
          </div>

          <!-- THE VINTAGE STAMP BUTTON -->
          <div class="np-stamp-container">
            <button class="np-stamp-btn" id="page-turn-btn">
              <span>FOLD & RETURN</span>
              <small>TO EARTH</small>
            </button>
          </div>
          
        </div>
      </div>
    `;
    
    // Attach the page turn logic
    this.el.querySelector("#page-turn-btn").addEventListener("click", () => {
      this.turnPage(onBack);
    });
    
    document.body.appendChild(this.el);
  }

  turnPage(onBack) {
    const wrapper = this.el.querySelector(".newspaper-wrapper");
    wrapper.classList.add("page-turning");
    
    setTimeout(() => {
      onBack();
      wrapper.classList.remove("page-turning");
    }, 1000); // Matches CSS animation time
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { this.el.remove(); }
}