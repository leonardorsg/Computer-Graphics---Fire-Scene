import { CGFobject } from "../../lib/CGF.js";

export class MyTorus extends CGFobject {
    constructor(scene, innerRadius, outerRadius, slices, loops) {
        super(scene);
        this.innerRadius = innerRadius;
        this.outerRadius = outerRadius;
        this.slices = slices;
        this.loops = loops;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        for (let loop = 0; loop <= this.loops; loop++) {
            const theta = (loop / this.loops) * 2 * Math.PI;
            const cosTheta = Math.cos(theta);
            const sinTheta = Math.sin(theta);

            for (let slice = 0; slice <= this.slices; slice++) {
                const phi = (slice / this.slices) * 2 * Math.PI;
                const cosPhi = Math.cos(phi);
                const sinPhi = Math.sin(phi);

                const x = (this.outerRadius + this.innerRadius * cosPhi) * cosTheta;
                const y = (this.outerRadius + this.innerRadius * cosPhi) * sinTheta;
                const z = this.innerRadius * sinPhi;

                this.vertices.push(x, y, z);
                const nx = cosPhi * cosTheta;
                const ny = cosPhi * sinTheta;
                const nz = sinPhi;
                this.normals.push(nx, ny, nz);
                this.texCoords.push(loop / this.loops, slice / this.slices);

                if (loop < this.loops && slice < this.slices) {
                    const first = loop * (this.slices + 1) + slice;
                    const second = first + this.slices + 1;

                    this.indices.push(first, second, second + 1);
                    this.indices.push(first, second + 1, first + 1);
                }
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}