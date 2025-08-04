import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";

export class MyLakeBorder extends CGFobject {
    constructor(scene, radius = 22, height = 0.5, thickness = 0.5, slices = 100) {
        super(scene);
        this.radius = radius;
        this.height = height;
        this.thickness = thickness;
        this.slices = slices;
        this.initBuffers();

        this.material = new CGFappearance(scene);
        this.material.setTexture(new CGFtexture(scene, "textures/mud2.png"));
        this.material.setTextureWrap('REPEAT', 'REPEAT');
        this.material.setAmbient(0.3, 0.25, 0.2, 1.0);
        this.material.setDiffuse(0.6, 0.5, 0.4, 1.0);
        this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.material.setShininess(5.0);
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Parameters for irregularity (should match lake for inner, and be similar for outer)
        const amp1 = 0.10 * this.radius;
        const amp2 = 0.06 * this.radius;
        const amp3 = 0.03 * this.radius;
        const freq1 = 2;
        const freq2 = 3;
        const freq3 = 7;

        const texScale = 0.08; // Adjust for more/less tiling

        for (let i = 0; i <= this.slices; i++) {
            const angle = i * 2 * Math.PI / this.slices;
            const u = i / this.slices;

            // Irregular inner radius (should match lake)
            const waveInner = Math.sin(angle * freq1) * amp1
                            + Math.cos(angle * freq2) * amp2
                            + Math.sin(angle * freq3) * amp3;
            const rInner = this.radius + waveInner;

            // Irregular outer radius (can be a bit more/less for sand effect)
            const waveOuter = Math.sin(angle * freq1) * (amp1 * 1.15)
                            + Math.cos(angle * freq2) * (amp2 * 1.1)
                            + Math.sin(angle * freq3) * (amp3 * 1.2);
            const rOuter = this.radius + this.thickness + waveOuter;

            // Bottom ring
            this.vertices.push(
                Math.cos(angle) * rOuter, 0, Math.sin(angle) * rOuter, // outer
                Math.cos(angle) * rInner, 0, Math.sin(angle) * rInner  // inner
            );
            this.normals.push(0, 1, 0, 0, 1, 0);
            this.texCoords.push(
                Math.cos(angle) * rOuter * texScale + 0.5, Math.sin(angle) * rOuter * texScale + 0.5, // outer
                Math.cos(angle) * rInner * texScale + 0.5, Math.sin(angle) * rInner * texScale + 0.5  // inner
            );

            // Top ring
            this.vertices.push(
                Math.cos(angle) * rOuter, this.height, Math.sin(angle) * rOuter, // outer
                Math.cos(angle) * rInner, this.height, Math.sin(angle) * rInner  // inner
            );
            this.normals.push(0, 1, 0, 0, 1, 0);
            this.texCoords.push(
                Math.cos(angle) * rOuter * texScale + 0.5, Math.sin(angle) * rOuter * texScale + 0.5, // outer
                Math.cos(angle) * rInner * texScale + 0.5, Math.sin(angle) * rInner * texScale + 0.5  // inner
            );

            const idx = i * 4;

            if (i < this.slices) {
                // Bottom face
                this.indices.push(idx, idx + 4, idx + 1);
                this.indices.push(idx + 1, idx + 4, idx + 5);

                // Outer wall
                this.indices.push(idx + 2, idx + 6, idx);
                this.indices.push(idx, idx + 6, idx + 4);

                // Top face
                this.indices.push(idx + 3, idx + 7, idx + 2);
                this.indices.push(idx + 2, idx + 7, idx + 6);

                // Inner wall
                this.indices.push(idx + 1, idx + 5, idx + 3);
                this.indices.push(idx + 3, idx + 5, idx + 7);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        this.material.apply();
        super.display();
    }
}
