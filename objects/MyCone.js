import { CGFobject } from "../../lib/CGF.js";
export class MyCone extends CGFobject {
    constructor(scene, slices, stacks, rotationAngle = 0, rotationAxis = 'x', curveFactor = 1, bendPower = 1) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.rotationAngle = rotationAngle;
        this.rotationAxis = rotationAxis.toLowerCase();
        this.curveFactor = curveFactor;     // how much the cone bends
        this.bendPower = bendPower;         // controls curve distribution (e.g., 1 = linear, 2 = parabolic)
        this.initBuffers();
}

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const alphaAng = 2 * Math.PI / this.slices;
        const rotRad = this.rotationAngle * Math.PI / 180;

        let curveX = 0, curveZ = 0;
        if (this.rotationAxis === 'x') curveZ = Math.tan(rotRad);
        else if (this.rotationAxis === 'z') curveX = Math.tan(rotRad);

        // ==== SIDE SURFACE ====
        for (let stack = 0; stack <= this.stacks; stack++) {
            const y = stack / this.stacks;
            const radius = 1 - y;
            const yFactor = Math.pow(y, this.bendPower);
            const offsetX = yFactor * curveX * this.curveFactor;
            const offsetZ = yFactor * curveZ * this.curveFactor;

            for (let slice = 0; slice <= this.slices; slice++) {
                const ang = slice * alphaAng;
                const x = radius * Math.cos(ang) + offsetX;
                const z = -radius * Math.sin(ang) + offsetZ;

                this.vertices.push(x, y, z);
                this.normals.push(x, 0, z); // Approximate sloped normals
                this.texCoords.push(slice / this.slices, 1 - y);
            }
        }

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const a = stack * (this.slices + 1) + slice;
                const b = a + this.slices + 1;

                this.indices.push(a, b, a + 1);
                this.indices.push(a + 1, b, b + 1);
            }
        }
        /*
        // ==== BASE CIRCLE ====
        const baseIndexStart = this.vertices.length / 3;
        for (let slice = 0; slice < this.slices; slice++) {
            const ang = slice * (2 * Math.PI / this.slices);
            const x = Math.cos(ang);
            const z = -Math.sin(ang);
            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0); // Normal facing down
            this.texCoords.push(0.5 + 0.5 * x, 0.5 + 0.5 * z);
        }

        const baseCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0.5);

        for (let slice = 0; slice < this.slices; slice++) {
            const next = (slice + 1) % this.slices;
            this.indices.push(baseCenterIndex, baseIndexStart + next, baseIndexStart + slice);
        }

        for (let slice = 0; slice < this.slices; slice++) {
            const next = (slice + 1) % this.slices;
            this.indices.push(baseCenterIndex, baseIndexStart + slice, baseIndexStart + next); // reversed order
        }
            */

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity);
        this.initBuffers();
        this.initNormalVizBuffers();
    }

    returnNormalizedVector(){
        const rotRad = this.rotationAngle * Math.PI / 180;

        // Curvature offset at tip (y = 1)
        let dx = 0, dz = 0;
        if (this.rotationAxis === 'x') dz = Math.tan(rotRad);
        else if (this.rotationAxis === 'z') dx = Math.tan(rotRad);

        // Vector from (0, 0, 0) to (dx, 1, dz)
        const vec = [dx, 1, dz];

        // Normalize
        const length = Math.sqrt(dx * dx + 1 + dz * dz);
        return [dx / length, 1 / length, dz / length];
    }
}
