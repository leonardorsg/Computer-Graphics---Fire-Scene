import { CGFobject } from "../../lib/CGF.js";

export class MyShadowCircle extends CGFobject {
    constructor(scene, radius = 1, slices = 32) {
        super(scene);
        this.radius = radius;
        this.slices = slices;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.indices = [];
        this.texCoords = [];

        // Center of the circle
        this.vertices.push(0, 0, 0);
        this.normals.push(0, -1, 0); // Facing upward
        this.texCoords.push(0.5, 0.5);

        for (let i = 0; i <= this.slices; i++) {
            const ang = 2 * Math.PI * i / this.slices;
            const x = this.radius * Math.cos(ang);
            const z = this.radius * Math.sin(ang);

            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0);
            this.texCoords.push(0.5 + 0.5 * Math.cos(ang), 0.5 + 0.5 * Math.sin(ang));
        }

        for (let i = 1; i <= this.slices; i++) {
            this.indices.push(0, i+1, i );
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
