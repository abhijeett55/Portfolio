import * as THREE from "three";

export class BhopalScene {
    constructor(parentElement, onBack) {
        this.container = document.createElement("div");
        this.container.className = "bhopal-3d-container";
        parentElement.appendChild(this.container);

        this.scene = new THREE.Scene();
        
        // 1. Bright Teal Background & Light Fog
        this.scene.background = new THREE.Color(0x80deea); // Light teal matching CSS
        this.scene.fog = new THREE.FogExp2(0x80deea, 0.02); // Lighter, thinner fog

        this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 5, 30);

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.container.appendChild(this.renderer.domElement);

        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        
        this.droplets = [];
        this.bursts = []; 
        
        
        this.techList = [
            // Programming Languages
            "Java 17/21",
            "JavaScript",
            "TypeScript",
            "Python",
            "SQL",

            // Frontend Development
            "React",
            "Angular",
            "HTML5",
            "CSS3",
            "RxJS",
            "Angular Material",
            "Bootstrap",
            "Monaco Editor",

            // Backend Development
            "Spring Boot",
            "Spring MVC",
            "Spring Security",
            "Spring Data JPA",
            "JPA",
            "Hibernate",
            "FastAPI",
            "SQLAlchemy",
            "RESTful APIs",
            "GraphQL",
            "JWT",
            "OAuth2",

            // Databases & Caching
            "PostgreSQL",
            "MongoDB",
            "MySQL",
            "Redis",

            // Messaging & Distributed Systems
            "Apache Kafka",
            "Event-Driven Architecture",
            "Asynchronous Processing",

            // Testing
            "JUnit 5",
            "Mockito",
            "Postman",
            "Integration Testing",
            "Regression Testing",

            // DevOps & Cloud
            "Docker",
            "Docker Compose",
            "Jenkins",
            "GitHub Actions",
            "CI/CD",
            "AWS",
            "Linux",
            "Git",
            "GitHub",
            "Maven",
            "Flyway",
            "Alembic",
            "MinIO",

            // Architecture & Core Concepts
            "Microservices",
            "Multi-Tenant Architecture",
            "Role-Based Access Control",
            "API Gateway",
            "System Design",
            "High-Level Design",
            "Low-Level Design",
            "Design Patterns",
            "SOLID Principles",
            "Object-Oriented Programming",
            "Data Structures & Algorithms",
            "DBMS",
            "Database Design",

            // 3D Graphics & Creative Development
            "Three.js",
            "OpenGL",
            "WebGL",
            "GLSL",
            "GSAP",
            "GSAP ScrollTrigger",
            "Vite",
            "Web Audio API"
        ];



        this.initLights();
        this.createWetFloor();
        this.createRain();
        this.setupInteraction(onBack);
        
        this.animate = this.animate.bind(this);
        this.animateId = requestAnimationFrame(this.animate);
    }

    initLights() {
        // Bright, white ambient light to fill the scene
        const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
        this.scene.add(ambientLight);
        
        // Top down bright cyan spotlight
        const spotLight = new THREE.SpotLight(0x00e5ff, 800, 100, Math.PI / 3, 0.5, 1);
        spotLight.position.set(0, 30, 10);
        spotLight.castShadow = true;
        this.scene.add(spotLight);

        // Secondary warm/white rim light for highlights
        const rimLight = new THREE.PointLight(0xffffff, 300, 50);
        rimLight.position.set(-15, 10, -10);
        this.scene.add(rimLight);
    }

    createWetFloor() {
        // A reflective, light teal floor
        const floorGeo = new THREE.PlaneGeometry(200, 200);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0x26c6da, // Medium teal
            roughness: 0.2,
            metalness: 0.6,
            transparent: true,
            opacity: 0.8
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -15;
        floor.receiveShadow = true;
        this.scene.add(floor);
    }

    createTextTexture(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

        // Draw Text (Dark Teal for contrast against light droplets)
        ctx.fillStyle = '#006064';
        ctx.font = 'bold 28px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 5;
        
        if (text.length > 10) {
            ctx.font = 'bold 22px "Courier New", monospace';
            const mid = Math.ceil(text.length / 2);
            ctx.fillText(text.substring(0, mid), 128, 110);
            ctx.fillText(text.substring(mid), 128, 150);
        } else {
            ctx.fillText(text, 128, 128);
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.needsUpdate = true;
        return texture;
    }

    createRain() {
        const dropCount = 80;

        for (let i = 0; i < dropCount; i++) {
            const tech = this.techList[Math.floor(Math.random() * this.techList.length)];
            
            const geo = new THREE.SphereGeometry(0.8, 32, 32);
            
            // 2. REALISTIC DROPLET (Droplet Blue)
            const mat = new THREE.MeshPhysicalMaterial({
                color: 0x00bfff,        // Deep sky blue
                transmission: 0.95,     // Highly transparent
                opacity: 1,
                transparent: true,
                roughness: 0.05,        // Very smooth
                metalness: 0.1,
                ior: 1.33,              
                thickness: 2.0,
                clearcoat: 1.0,         // Wet look
                clearcoatRoughness: 0.1,
                emissive: 0x0088cc,     // Slight internal glow
                emissiveIntensity: 0.2
            });

            const drop = new THREE.Mesh(geo, mat);
            drop.scale.set(1, 1.6, 1); // Stretch
            
            // Add the text inside
            const spriteMat = new THREE.SpriteMaterial({ 
                map: this.createTextTexture(tech), 
                transparent: true,
                depthWrite: false
            });
            const textSprite = new THREE.Sprite(spriteMat);
            textSprite.scale.set(2.5, 2.5, 1);
            drop.add(textSprite); 
            
            // Random position
            drop.position.set(
                (Math.random() - 0.5) * 80, 
                (Math.random() * 80) - 10,  
                (Math.random() - 0.5) * 40  
            );

            drop.userData = {
                speed: 0.08 + Math.random() * 0.15,
                originalTech: tech,
                isBurst: false
            };

            this.droplets.push(drop);
            this.scene.add(drop);
        }
    }

    setupInteraction(onBack) {
        const onPointerDown = (event) => {
            this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

            this.raycaster.setFromCamera(this.pointer, this.camera);
            
            // Added 'true' to make the raycaster check the text sprites inside the drops
            const intersects = this.raycaster.intersectObjects(this.droplets, true);

            if (intersects.length > 0) {
                let hitObject = intersects[0].object;

                // Traverse up the hierarchy to find the actual droplet mesh with the userData
                while (hitObject && !hitObject.userData.originalTech) {
                    hitObject = hitObject.parent;
                }

                // Safety check: Ensure it's a valid droplet that hasn't burst yet
                if (hitObject && !hitObject.userData.isBurst) {
                    this.triggerBurst(hitObject, event.clientX, event.clientY);
                }
            }
        };

        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    triggerBurst(drop, screenX, screenY) {
        // Double safety check to prevent "undefined" bursts
        if (!drop || !drop.userData || !drop.userData.originalTech) return;

        drop.userData.isBurst = true;
        drop.visible = false;

        const burstText = document.createElement("div");
        burstText.className = "cyber-burst-text";
        burstText.innerText = drop.userData.originalTech;
        burstText.style.left = `${screenX}px`;
        burstText.style.top = `${screenY}px`;
        document.body.appendChild(burstText);
        setTimeout(() => burstText.remove(), 1200);

        // 3D Shockwave Ring (Cyan/White)
        const splashGeo = new THREE.RingGeometry(0.1, 0.5, 32);
        const splashMat = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, // White flash
            side: THREE.DoubleSide, 
            transparent: true, 
            opacity: 1,
            blending: THREE.AdditiveBlending
        });
        const splash = new THREE.Mesh(splashGeo, splashMat);
        splash.position.copy(drop.position);
        
        splash.lookAt(this.camera.position);
        this.scene.add(splash);
        this.bursts.push({ mesh: splash, life: 1 });

        // Respawn
        setTimeout(() => {
            const newTech = this.techList[Math.floor(Math.random() * this.techList.length)];
            drop.children[0].material.map.dispose();
            drop.children[0].material.map = this.createTextTexture(newTech);
            drop.children[0].material.needsUpdate = true;
            
            drop.userData.originalTech = newTech;
            drop.position.y = 60; 
            drop.position.x = (Math.random() - 0.5) * 80;
            drop.position.z = (Math.random() - 0.5) * 40;
            drop.visible = true;
            drop.userData.isBurst = false;
        }, 600);
    }

    animate() {
        this.animateId = requestAnimationFrame(this.animate);
        const time = performance.now() * 0.001;

        this.droplets.forEach((drop, index) => {
            if (drop.userData.isBurst) return;

            drop.position.y -= drop.userData.speed;

            drop.position.x += Math.sin(time + index) * 0.03;
            drop.rotation.z = Math.sin(time + index) * 0.1;

            if (drop.position.y < -15) { 
                drop.position.y = 60;
                drop.position.x = (Math.random() - 0.5) * 80;
                
                const newTech = this.techList[Math.floor(Math.random() * this.techList.length)];
                drop.children[0].material.map.dispose();
                drop.children[0].material.map = this.createTextTexture(newTech);
                drop.children[0].material.needsUpdate = true;
                drop.userData.originalTech = newTech;
            }
        });

        // Animate Bursts
        for (let i = this.bursts.length - 1; i >= 0; i--) {
            const burst = this.bursts[i];
            burst.life -= 0.04;
            burst.mesh.scale.multiplyScalar(1.15);
            burst.mesh.material.opacity = burst.life;

            if (burst.life <= 0) {
                this.scene.remove(burst.mesh);
                burst.mesh.geometry.dispose();
                burst.mesh.material.dispose();
                this.bursts.splice(i, 1);
            }
        }

        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        cancelAnimationFrame(this.animateId);
        this.renderer.dispose();
        this.container.remove();
    }
}