import './MumbaiPage.css';
import myPhoto from '../assets/Me.jpg';

export class MumbaiPage {
  constructor(onBack) {
    this.el = document.createElement("div");
    this.el.className = "city-page mumbai-newspaper-theme";
    
    this.el.innerHTML = `
      <div class="newspaper-wrapper">
        <div class="newspaper-fullscreen" id="paper-content">
          
          <!-- MASTHEAD -->
          <header class="np-header">
            <div class="np-header-top">
              <span>VOL. १ | मुंबई आवृत्ती</span>
              <span>FULL STACK JAVA DEVELOPER</span>
              <span>अंदाजे. 2026</span>
            </div>
            <h1 class="np-title">The Dev Times</h1>
            <div class="np-header-bottom">
              <span>"सर्व कोड जो छापण्यास योग्य आहे"</span>
              <span>किंमत: १ क्लिक</span>
            </div>
          </header>

          <!-- MAIN MULTI-COLUMN ARTICLE BODY -->
          <div class="np-body">
            <h2 class="np-headline">DEVELOPER OPTIMIZES API RESPONSE TIME BY 87% IN MULTI-TENANT PLATFORM</h2>
            <h3 class="np-subheadline">Abhijeet Biswas Builds Scalable, Secure Solutions Using Java, Spring Boot, and React</h3>

            <div class="np-columns">
              
              <p class="np-lead">Abhijeet Biswas, a Full Stack Java Developer, has successfully deployed a comprehensive multi-tenant online examination platform for educational institutes, branches, teachers, and students.</p>
              
              <figure class="np-photo">
                <img src="${myPhoto}" alt="Abhijeet Biswas">
                <figcaption>Abhijeet Biswas, Full Stack Developer, at the helm of the multi-tenant platform architecture.</figcaption>
              </figure>

              <p>Using a robust stack of Java 17/21, Spring Boot, and React/Angular, Abhijeet developed responsive dashboards and integrated frontend components with secure REST APIs. The system handles complex workflows including student management, examination scheduling, and real-time results.</p>
              
              <div class="np-pull-quote">
                "Optimized API data access reduced teacher examination-list response times from 30.5 seconds to just 3.9 seconds."
              </div>

              <p>By addressing N+1 queries and unnecessary database round trips, the application achieved massive performance gains. Security was paramount, implementing role-based access control (RBAC), provider-level data isolation, and secure session handling using Spring Security.</p>
              
              <!-- PROJECT ARCHIVES -->
              <h4 class="np-section-title">THE PROJECT ARCHIVES</h4>
              
              <p>
                <strong>Nucleus (Code Sandbox):</strong> Revolutionizing online coding, 
                <a href="https://nucleus-green.vercel.app/" target="_blank">Nucleus</a> 
                is a browser-based code execution platform that enables users to write, 
                edit, and execute code directly from their browsers. Built using 
                <strong>React.js and Spring Boot</strong>, it leverages 
                <strong>WebSockets</strong> for real-time, bidirectional communication 
                between the frontend and backend, enabling asynchronous code execution 
                and live execution-status updates. Designed RESTful APIs to manage code 
                submissions and execution requests, while implementing a 
                <strong>Docker-based containerized execution environment</strong> to 
                ensure process isolation and improve execution security. The platform 
                follows a modular architecture, separating code execution management, 
                API communication, and user interactions to deliver a responsive and 
                interactive coding experience.
              </p>


              <p>
                <strong>Vaultic (Cloud Storage):</strong> Developed a scalable cloud-based 
                file storage platform, <a href="https://vaultic-abhijeett55.vercel.app/" target="_blank">Vaultic</a>, 
                enabling users to securely upload, store, and manage large files efficiently. 
                Built using <strong>Angular and Spring Boot</strong>, it implements 
                <strong>asynchronous multipart chunked uploads</strong> using MinIO object 
                storage, supporting large-file uploads of up to 2GB. Integrated 
                <strong>Redis caching</strong> to optimize frequently accessed file metadata 
                and reduce metadata lookup latency by approximately 70%. Designed backend 
                APIs to manage file operations and upload workflows, improving upload 
                reliability, performance, and scalability while leveraging object storage 
                for efficient file management.
              </p>
              <p>
                <strong>Posify (Project Management Platform):</strong> Streamlining team collaboration and project tracking, <a href="#" target="_blank">Posify</a> is a Jira-inspired project management application designed to help teams organize projects, manage tasks, and track development workflows efficiently. Built using <strong>Angular and Spring Boot</strong>, it provides a structured workspace for project creation, task assignment, and progress tracking. Implemented RESTful APIs to manage projects, tasks, users, and workflow operations, with a modular backend architecture to maintain separation of concerns. The platform focuses on improving team productivity through centralized task management, collaborative project tracking, and streamlined workflow management.
              </p>
              <p>
                <strong>Emarktheum (Cryptocurrency Marketplace):</strong> Developed a cryptocurrency marketplace designed to facilitate digital asset trading and provide users with a centralized platform to explore and manage cryptocurrency transactions. Built with a focus on seamless user interactions, secure transaction workflows, and efficient marketplace operations. Implemented backend services and RESTful APIs to handle user management, cryptocurrency listings, transaction processing, and marketplace operations, with an emphasis on scalability, maintainability, and secure data handling.
              </p>
              

              <h4 class="np-section-title">TECHNICAL MATRIX</h4>
              <p><strong>Languages:</strong> Java, JavaScript, TypeScript, SQL, Python.</p>
              <p><strong>Backend:</strong> Spring Boot, Spring MVC, Spring Security, RESTful APIs, GraphQL, JPA, Hibernate.</p>
              <p><strong>Frontend:</strong> React, Angular, HTML5, CSS3, RxJS.</p>
              <p><strong>DevOps & DB:</strong> PostgreSQL, MongoDB, Redis, Kafka, Docker, GitHub Actions.</p>

              

            </div>

            <!-- FULL WIDTH BANNER AD -->
            <div class="np-banner-ad">
              <h3>WANTED: CREATIVE AGENCY OR TECH TEAM</h3>
              <p>Seeking a passionate developer to build next-generation web experiences? Look no further.</p>
              <a href="mailto:abhijeetavi25@gmail.com" class="np-ad-btn">HIRE ME TODAY</a>
            </div>
            
          </div>

          <div class="np-stamp-container">
            <button class="np-stamp-btn" id="page-turn-btn">
              <span>FOLD & RETURN</span>
              <small>TO EARTH</small>
            </button>
          </div>
          
        </div>
      </div>
    `;
    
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
    }, 1000); 
  }

  show() { this.el.classList.add("show"); }
  hide() { this.el.classList.remove("show"); }
  dispose() { this.el.remove(); }
}