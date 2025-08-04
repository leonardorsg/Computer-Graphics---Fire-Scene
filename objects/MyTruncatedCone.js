import { CGFobject } from "../../lib/CGF.js";

export class MyTruncatedCone extends CGFobject {
    constructor(scene, slices, stacks, baseRadius, topRadius, height) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.baseRadius = baseRadius;
        this.topRadius = topRadius;
        this.height = height;

        this.texRepeatX = 1.2; // horizontal
        this.texRepeatY = 0.9; // vertical

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        for (let stack = 0; stack <= this.stacks; stack++) {
            const z = (stack / this.stacks) * this.height;
            const radius = this.baseRadius + (this.topRadius - this.baseRadius) * (stack / this.stacks);

            for (let slice = 0; slice < this.slices; slice++) {
                const theta = slice * 2 * Math.PI / this.slices;
                const x = Math.cos(theta);
                const y = Math.sin(theta);

                this.vertices.push(radius * x, z, radius * y);
                this.normals.push(x, 0.4, y);
                const u = (slice / this.slices) * this.texRepeatX;
                const v = (stack / this.stacks) * this.texRepeatY;
                this.texCoords.push(u, v);
            }

            this.vertices.push(radius * 1, z, 0);
            this.normals.push(1, 0.4, 0);
            this.texCoords.push(this.texRepeatX, (stack / this.stacks) * this.texRepeatY);
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = stack * (this.slices + 1) + slice;
                const second = first + this.slices + 1;

                this.indices.push(first, second, first + 1);
                this.indices.push(second, second + 1, first + 1);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
