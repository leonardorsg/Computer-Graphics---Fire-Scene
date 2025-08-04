import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyTruncatedCone } from "../objects/MyTruncatedCone.js";
import { MyCircle } from "../objects/MyCircle.js";
import { MySphere } from "../objects/MySphere.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyVolcano extends CGFobject {
    constructor(scene, radius = 20, height = 20, x = 80, z = -80) {
        super(scene);
        this.scene = scene;
        this.x = x;
        this.z = z;
        this.height = height;
        this.radius = radius;

        this.body = new MyTruncatedCone(scene, 80, 50, radius, radius * 0.25, height); 
        this.lavaTop = new MyCircle(scene, 40);
        this.lavaInside = new MyCircle(scene, 40);
        this.base = new MyPlane(scene, 10, 0, 1, 0, 1);

        this.particles = [];
        this.smokeParticles = [];
        this.ashParticles = [];

        this.lastEruption = 0;
        this.eruptionInterval = 4000;
        this.eruptionSound = new Audio("sounds/volcano_eruption.mp3");
        this.eruptionSound.volume = 0.5;
        
        this.initMaterials();
    }

    initMaterials() {
        this.rockMaterial = new CGFappearance(this.scene);
        this.rockMaterial.setTexture(new CGFtexture(this.scene, "textures/volcano1.png"));
        this.rockMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.rockMaterial.setAmbient(0.2, 0.2, 0.2, 1);
        this.rockMaterial.setDiffuse(0.4, 0.4, 0.4, 1);
        this.rockMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.rockMaterial.setShininess(10.0);

        this.lavaMaterial = new CGFappearance(this.scene);
        this.lavaMaterial.setTexture(new CGFtexture(this.scene, "textures/lava.png"));
        this.lavaMaterial.setAmbient(1.0, 0.3, 0.0, 1);
        this.lavaMaterial.setDiffuse(1.0, 0.2, 0.0, 1);
        this.lavaMaterial.setSpecular(0.8, 0.3, 0.1, 1);
        this.lavaMaterial.setEmission(1.0, 0.4, 0.0, 1);

        this.particleMaterial = new CGFappearance(this.scene);
        this.particleMaterial.setTexture(new CGFtexture(this.scene, "textures/lava.png"));
        this.particleMaterial.setAmbient(1.0, 0.5, 0.0, 1);
        this.particleMaterial.setDiffuse(1.0, 0.2, 0.0, 1);
        this.particleMaterial.setSpecular(0.3, 0.2, 0.1, 1);
        this.particleMaterial.setEmission(1.0, 0.5, 0.0, 1); 
        this.particleMaterial.setShininess(50.0);
                
        this.smokeMaterial = new CGFappearance(this.scene);
        this.smokeMaterial.setAmbient(0.1, 0.1, 0.1, 0.3);   
        this.smokeMaterial.setDiffuse(0.2, 0.2, 0.2, 0.3);
        this.smokeMaterial.setSpecular(0.0, 0.0, 0.0, 1.0);
        this.smokeMaterial.setShininess(1.0);
        this.smokeMaterial.setEmission(0.05, 0.05, 0.05, 0.3);
        

        this.baseMaterial = new CGFappearance(this.scene);
        this.baseMaterial.setTexture(new CGFtexture(this.scene, "textures/volcano.png"));
        this.baseMaterial.setAmbient(0.3, 0.2, 0.2, 1);
        this.baseMaterial.setDiffuse(0.6, 0.4, 0.3, 1);
        this.baseMaterial.setSpecular(0.2, 0.2, 0.2, 1);
        this.baseMaterial.setShininess(5.0);
        
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(this.x, -19.5, this.z);

        // Base
        this.scene.pushMatrix();
        this.scene.scale(this.radius * 1.4 + Math.random() * 0.3, 1, this.radius * 1.2 + Math.random() * 0.3);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.baseMaterial.apply();
        this.base.display();
        this.scene.popMatrix();

        // Corpo
        this.rockMaterial.apply();
        this.body.display();
        // Lava no topo - frente
        this.scene.pushMatrix();
        this.scene.translate(0, this.height, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(this.radius * 0.25, this.radius * 0.25, 1);
        this.lavaMaterial.apply();
        this.lavaTop.display();
        this.scene.popMatrix();

        // Lava no topo - verso (segunda face)
        this.scene.pushMatrix();
        this.scene.translate(0, this.height, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0); 
        this.scene.scale(this.radius * 0.25, this.radius * 0.25, 1);
        this.lavaMaterial.apply();
        this.lavaTop.display();
        this.scene.popMatrix();

                

        // Lava interior 
        this.scene.pushMatrix();
        this.scene.translate(0, this.height - 0.2, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(this.radius * 0.25, this.radius * 0.25, 1);
        this.lavaMaterial.apply();
        this.lavaInside.display();
        this.scene.popMatrix();
        

        // Partículas de lava
        this.particleMaterial.apply();
        for (let p of this.particles) {
            this.scene.pushMatrix();
            this.scene.translate(p.x, p.y, p.z);
            this.scene.scale(p.scale, p.scale, p.scale);
            p.sphere.display();
            this.scene.popMatrix();
        }

        // Partículas de fumo
        this.smokeMaterial.apply();
        for (let s of this.smokeParticles) {
            this.scene.pushMatrix();
            this.scene.translate(s.x, s.y, s.z);
            this.scene.scale(s.scale, s.scale, s.scale);
            s.sphere.display();
            this.scene.popMatrix();
        }
        this.scene.setActiveShaderSimple(this.scene.defaultShader); 
        this.smokeMaterial.apply(); 
        for (let a of this.ashParticles) {
            this.scene.pushMatrix();
            this.scene.translate(a.x, a.y, a.z);
            this.scene.scale(a.scale, a.scale, a.scale);
            a.sphere.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }

    update(t) {
        const now = t;
        if (now - this.lastEruption > this.eruptionInterval) {
            this.emitParticles();
            this.lastEruption = now;
        }

        // Atualizar lava
        for (let p of this.particles) {
            p.x += p.vx + 0.01 * Math.sin(now / 100);
            p.z += p.vz + 0.01 * Math.cos(now / 100);
            p.y += p.vy;
            p.vy -= 0.01;
        }
        this.particles = this.particles.filter(p => p.y > 0);

        // Atualizar fumo
        this.generateSmoke();
        for (let s of this.smokeParticles) {
            s.y += s.vy;
            s.age++;
        }
        this.smokeParticles = this.smokeParticles.filter(s => s.age < s.maxAge);
        this.generateAsh();
        for (let a of this.ashParticles) {
            a.y -= a.vy;
        }
        this.ashParticles = this.ashParticles.filter(a => a.y > 0);

    }
    generateAsh() {
        const numAsh = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < numAsh; i++) {
            const x = Math.random() * this.radius * 2 - this.radius;
            const y = 30 + Math.random() * 10;
            const z = Math.random() * this.radius * 2 - this.radius;
    
            this.ashParticles.push({
                x: x,
                y: y,
                z: z,
                vy: 0.01 + Math.random() * 0.02,
                scale: 0.05 + Math.random() * 0.05,
                sphere: new MySphere(this.scene, 6, 6, 1)
            });
        }
    }
    
    emitParticles() {
        if (this.eruptionSound) {
            this.eruptionSound.currentTime = 0;
            this.eruptionSound.play();
        }
        const numParticles = 5 + Math.floor(Math.random() * 3);
        for (let i = 0; i < numParticles; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const spread = Math.random() * Math.PI / 12;
            const speed = 0.3 + Math.random() * 0.4;
            const vx = Math.cos(angle) * Math.cos(spread) * speed;
            const vz = Math.sin(angle) * Math.cos(spread) * speed;
            const vy = Math.sin(spread) * speed + 0.2;
            const scale = 0.2 + Math.random() * 0.2;

            this.particles.push({
                x: 0,
                y: this.height,
                z: 0,
                vx: vx,
                vy: vy,
                vz: vz,
                scale: scale,
                sphere: new MySphere(this.scene, 10, 10, 1)
            });
        }
    }

    generateSmoke() {
        const numSmoke = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < numSmoke; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const radius = Math.random() * this.radius * 0.05;
            const x = radius * Math.cos(angle);
            const z = radius * Math.sin(angle);

            this.smokeParticles.push({
                x: x,
                y: this.height,
                z: z,
                vy: 0.02 + Math.random() * 0.01,
                scale: 0.3 + Math.random() * 0.3,
                age: 0,
                maxAge: 300 + Math.random() * 200,
                sphere: new MySphere(this.scene, 6, 6, 1)
            });
        }
    }
}
