import { CGFobject, CGFappearance, CGFtexture, CGFshader } from "../../lib/CGF.js";

export class MyFire extends CGFobject {
    constructor(scene, x, z, birthTime = Date.now()) {
        super(scene);
        this.x = x;
        this.z = z;
        this.birthTime = birthTime;
        this.active = false;
        this.extinguished = false; 

        this.triangles = [];
        for (let i = 0; i < 15; i++) {
            this.triangles.push({
                offsetX: (Math.random() - 0.5) * 3,
                offsetZ: (Math.random() - 0.5) * 3,
                baseHeight: 2 + Math.random() * 2,
                maxExtra: 4 + Math.random() * 3,
                width: 1 + Math.random() * 0.6,
                angle: Math.random() * Math.PI * 2
            });
        }

        this.initBuffers();
        this.extinctionStart = null;
        this.extinctionDuration = 2000;
        
    }

    initBuffers() {
        this.vertices = [
            -1, 0, 0,
             1, 0, 0,
             0, 1, 0
        ];

        this.indices = [0, 1, 2];

        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        this.texCoords = [
            0, 0,
            1, 0,
            0.5, 1
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    activate(currentTime) {
        if (!this.extinguished) {
            this.active = true;
            this.birthTime = currentTime;
        }
    }

    extinguish() {
        if (this.active && !this.extinguished) {
            this.extinctionStart = Date.now();
            this.extinguished = true;
        }
    }
    

    isUnder(x, z, radius = 10) {
        const dx = this.x - x;
        const dz = this.z - z;
        return this.active && (dx * dx + dz * dz) <= radius * radius;
    }

    display() {
        if (!this.active && !this.extinguished) return;
    
        const now = Date.now();
        const timeSinceBirth = (now - this.birthTime) / 1000;
        const t = now / 500;
    
        let extinctionProgress = 0;
    
        if (this.extinguished) {
            if (!this.extinctionStart) return; 
            const elapsed = now - this.extinctionStart;
            extinctionProgress = Math.min(1, elapsed / this.extinctionDuration);
    
            if (extinctionProgress >= 1) return; 
        }
    
        const scaleMultiplier = this.extinguished ? 1 - extinctionProgress : 1;
    
        for (let i = 0; i < this.triangles.length; i++) {
            const tri = this.triangles[i];
            const baseX = this.x + tri.offsetX;
            const baseZ = this.z + tri.offsetZ;
            const horizontalSway = 0.2 * Math.sin(t + tri.offsetZ * 4);
            const growthFactor = Math.min(1.0, timeSinceBirth / 10);
            const currentHeight = (tri.baseHeight + tri.maxExtra * growthFactor) * scaleMultiplier;
    
            const currentWidth = tri.width * scaleMultiplier;
    
            this.scene.pushMatrix();
            this.scene.translate(baseX + horizontalSway , -19.5, baseZ);
            this.scene.rotate(tri.angle, 0, 1, 0);
            this.scene.scale(currentWidth, currentHeight , 1);
            super.display();
            this.scene.popMatrix();
        }
        const elapsed = (Date.now() - this.birthTime) / 1000;
        const spreadSpeed = 6; 
        this.currentRadius = Math.min(this.maxRadius, 2 + elapsed * spreadSpeed);
    }
    setMaxRadius(maxRadius) {
        this.maxRadius = maxRadius;
    }
}