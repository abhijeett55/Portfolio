import * as THREE from "three";
import { sounds } from "../utils/SoundManager";

export class BhopalScene {
    constructor(parentElement, onBack) {
        this.container = document.createElement("div");
        this.container.className = "bhopal-3d-container";
        parentElement.appendChild(this.container);

        this.scene = new THREE.Scene();
        
        this.scene.background = new THREE.Color(0x80deea); 
        this.scene.fog = new THREE.FogExp2(0x80deea, 0.02); 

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
        this.particles = []; 
        
        sounds.load("splash", "/sounds/splash.mp3"); 

        this.techList = [
            "Java 17/21", "JavaScript", "TypeScript", "Python", "SQL", "React", "Angular", "HTML5", "CSS3", 
            "RxJS", "Angular Material", "Bootstrap", "Monaco Editor", "Spring Boot", "Spring MVC", 
            "Spring Security", "Spring Data JPA", "JPA", "Hibernate", "FastAPI", "SQLAlchemy", "RESTful APIs", 
            "GraphQL", "JWT", "OAuth2", "PostgreSQL", "MongoDB", "MySQL", "Redis", "Apache Kafka", 
            "Event-Driven Architecture", "Asynchronous Processing", "JUnit 5", "Mockito", "Postman", 
            "Integration Testing", "Regression Testing", "Docker", "Docker Compose", "Jenkins", 
            "GitHub Actions", "CI/CD", "AWS", "Linux", "Git", "GitHub", "Maven", "Flyway", "Alembic", 
            "MinIO", "Microservices", "Multi-Tenant Architecture", "Role-Based Access Control", 
            "API Gateway", "System Design", "High-Level Design", "Low-Level Design", "Design Patterns", 
            "SOLID Principles", "Object-Oriented Programming", "Data Structures & Algorithms", "DBMS", 
            "Database Design", "Three.js", "OpenGL", "WebGL", "GLSL", "GSAP", "GSAP ScrollTrigger", 
            "Vite", "Web Audio API"
        ];

        this.initLights();
        this.createWetFloor();
        this.createRain();
        this.setupInteraction(onBack);
        
        this.animate = this.animate.bind(this);
        this.animateId = requestAnimationFrame(this.animate);
    }

    initLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
        this.scene.add(ambientLight);
        
        const spotLight = new THREE.SpotLight(0x00e5ff, 800, 100, Math.PI / 3, 0.5, 1);
        spotLight.position.set(0, 30, 10);
        spotLight.castShadow = true;
        this.scene.add(spotLight);

        const rimLight = new THREE.PointLight(0xffffff, 300, 50);
        rimLight.position.set(-15, 10, -10);
        this.scene.add(rimLight);
    }

    createWetFloor() {
        const floorGeo = new THREE.PlaneGeometry(200, 200);
        const floorMat = new THREE.MeshStandardMaterial({
            color: 0x26c6da,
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

    createTeardropGeometry() {
        const geometry = new THREE.SphereGeometry(0.9, 32, 32);
        const positionAttribute = geometry.attributes.position;
        
        for (let i = 0; i < positionAttribute.count; i++) {
            const y = positionAttribute.getY(i);
            const x = positionAttribute.getX(i);
            const z = positionAttribute.getZ(i);
            
            if (y > 0) {
                const factor = Math.pow(y / 0.9, 1.2); 
                positionAttribute.setX(i, x * (1 - factor));
                positionAttribute.setZ(i, z * (1 - factor));
                positionAttribute.setY(i, y * 2.2); 
            } else {
                positionAttribute.setY(i, y * 1.1); 
            }
        }
        geometry.computeVertexNormals();
        return geometry;
    }

    createTextTexture(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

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
        const dropGeometry = this.createTeardropGeometry(); 

        for (let i = 0; i < dropCount; i++) {
            const tech = this.techList[Math.floor(Math.random() * this.techList.length)];
            
            const mat = new THREE.MeshPhysicalMaterial({
                color: 0x00bfff,        
                transmission: 0.95,     
                opacity: 1,
                transparent: true,
                roughness: 0.05,        
                metalness: 0.1,
                ior: 1.33,              
                thickness: 2.0,
                clearcoat: 1.0,         
                clearcoatRoughness: 0.1,
                emissive: 0x0088cc,     
                emissiveIntensity: 0.2
            });

            const drop = new THREE.Mesh(dropGeometry, mat);
            
            const spriteMat = new THREE.SpriteMaterial({ 
                map: this.createTextTexture(tech), 
                transparent: true,
                depthWrite: false
            });
            const textSprite = new THREE.Sprite(spriteMat);
            
            textSprite.scale.set(2.0, 2.0, 1); 
            textSprite.position.y = -0.2; 
            
            drop.add(textSprite); 
            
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
        // --- SAVE THE EVENT LISTENERS SO WE CAN REMOVE THEM LATER ---
        this.onPointerDown = (event) => {
            this.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

            this.raycaster.setFromCamera(this.pointer, this.camera);
            const intersects = this.raycaster.intersectObjects(this.droplets, true);

            if (intersects.length > 0) {
                let hitObject = intersects[0].object;

                while (hitObject && !hitObject.userData.originalTech) {
                    hitObject = hitObject.parent;
                }

                if (hitObject && !hitObject.userData.isBurst) {
                    this.triggerBurst(hitObject, event.clientX, event.clientY);
                }
            }
        };

        this.onWindowResize = () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('pointerdown', this.onPointerDown);
        window.addEventListener('resize', this.onWindowResize);
    }

    triggerBurst(drop, screenX, screenY) {
        if (!drop || !drop.userData || !drop.userData.originalTech) return;

        drop.userData.isBurst = true;
        drop.visible = false;

        const randomVolume = 0.3 + Math.random() * 0.3; 
        const played = sounds.play("splash", { volume: randomVolume });
        
        if (!played) sounds.play("dive", { volume: 0.2 });

        const burstText = document.createElement("div");
        burstText.className = "cyber-burst-text";
        burstText.innerText = drop.userData.originalTech;
        burstText.style.left = `${screenX}px`;
        burstText.style.top = `${screenY}px`;
        document.body.appendChild(burstText);
        setTimeout(() => burstText.remove(), 1200);

        const splashGeo = new THREE.RingGeometry(0.1, 0.5, 32);
        const splashMat = new THREE.MeshBasicMaterial({ 
            color: 0xffffff, 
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

        for (let i = 0; i < 8; i++) {
            const particleGeo = new THREE.SphereGeometry(0.1, 8, 8);
            const particleMat = new THREE.MeshBasicMaterial({ color: 0x00bfff });
            const particle = new THREE.Mesh(particleGeo, particleMat);
            
            particle.position.copy(drop.position);
            
            const velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 0.5,
                (Math.random() - 0.5) * 0.5,
                (Math.random() - 0.5) * 0.5
            );
            
            this.particles.push({ mesh: particle, velocity, life: 1 });
            this.scene.add(particle);
        }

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

            drop.rotation.y += 0.01;
            drop.rotation.z = Math.sin(time + index) * 0.1;

            drop.position.y -= drop.userData.speed;
            drop.position.x += Math.sin(time + index) * 0.03;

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

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= 0.03;
            p.velocity.y -= 0.02; 
            p.mesh.position.add(p.velocity);
            p.mesh.scale.setScalar(p.life);

            if (p.life <= 0) {
                this.scene.remove(p.mesh);
                p.mesh.geometry.dispose();
                p.mesh.material.dispose();
                this.particles.splice(i, 1);
            }
        }

        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        cancelAnimationFrame(this.animateId);
        
        // --- CRITICAL FIX: REMOVE EVENT LISTENERS ---
        window.removeEventListener('pointerdown', this.onPointerDown);
        window.removeEventListener('resize', this.onWindowResize);

        // Dispose all materials and geometries to free memory
        this.scene.traverse((object) => {
            if (object.isMesh || object.isSprite) {
                if (object.geometry) object.geometry.dispose();
                if (object.material) {
                    if (Array.isArray(object.material)) {
                        object.material.forEach(m => m.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            }
        });

        this.renderer.dispose();
        this.container.remove();
    }
}