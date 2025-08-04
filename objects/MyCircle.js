import { CGFobject } from '../../lib/CGF.js';

export class MyCircle extends CGFobject {
    /**
     * @param {CGFscene} scene - Reference to the scene
     * @param {number} slices - Number of divisions around the circle (more = smoother)
     * @param {boolean} inverted - Whether to render the circle facing inward
     */
    constructor(scene, slices, inverted = false) {
        super(scene);
        this.slices = slices;
        this.inverted = inverted;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.indices = [];
        this.texCoords = [];
    
        // Center point
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, 1);
        this.texCoords.push(0.5, 0.5);
    
        const angleStep = (2 * Math.PI) / this.slices;
    
        // Circunferência (lado da frente)
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * angleStep;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
    
            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, 1); // Frente
            this.texCoords.push(0.5 + x * 0.5, 0.5 + y * 0.5);
    
            if (i > 0) {
                this.indices.push(0, i + 1, i);
            }
        }
    
        // === Face de trás ===
    
        const centerIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, -1);
        this.texCoords.push(0.5, 0.5);
    
        const offset = centerIndex + 1;
    
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * angleStep;
            const x = Math.cos(angle);
            const y = Math.sin(angle);
    
            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, -1); // Verso
            this.texCoords.push(0.5 + x * 0.5, 0.5 + y * 0.5);
    
            if (i > 0) {
                this.indices.push(centerIndex, offset + i, offset + i - 1);
            }
        }
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    

    /**
     * Updates texture coordinates
     * @param {number} length_s - Texture scale in S direction
     * @param {number} length_t - Texture scale in T direction
     */
    updateTexCoords(length_s, length_t) {
        // Can be implemented if needed for texture scaling
    }
}