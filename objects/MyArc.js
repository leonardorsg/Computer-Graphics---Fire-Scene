import { CGFobject } from "../../lib/CGF.js";

export class MyArc extends CGFobject {
    constructor(scene, innerRadius, outerRadius, angle, slices, width) {
        super(scene);
        this.innerRadius = innerRadius;
        this.outerRadius = outerRadius;
        this.angle = angle; // Angle in radians
        this.slices = slices; // Number of divisions along the arc
        this.width = width; // Thickness of the arc
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const deltaAngle = this.angle / this.slices; // Angle step for each slice

        for (let i = 0; i <= this.slices; i++) {
            const theta = i * deltaAngle; // Current angle

            // Calculate the parabolic offset for the arc
            const parabolicOffset = Math.pow(theta - this.angle / 2, 2) / this.angle;

            // Front face (inner and outer vertices)
            const xInnerFront = (this.innerRadius + parabolicOffset) * Math.cos(theta);
            const yInnerFront = (this.innerRadius + parabolicOffset) * Math.sin(theta);
            const zInnerFront = this.width / 2; // Front face

            const xOuterFront = (this.outerRadius + parabolicOffset) * Math.cos(theta);
            const yOuterFront = (this.outerRadius + parabolicOffset) * Math.sin(theta);
            const zOuterFront = this.width / 2; // Front face

            // Back face (inner and outer vertices)
            const xInnerBack = xInnerFront;
            const yInnerBack = yInnerFront;
            const zInnerBack = -this.width / 2; // Back face

            const xOuterBack = xOuterFront;
            const yOuterBack = yOuterFront;
            const zOuterBack = -this.width / 2; // Back face

            // Add vertices
            this.vertices.push(
                xInnerFront, yInnerFront, zInnerFront, // Front inner
                xOuterFront, yOuterFront, zOuterFront, // Front outer
                xInnerBack, yInnerBack, zInnerBack,   // Back inner
                xOuterBack, yOuterBack, zOuterBack    // Back outer
            );

            // Add normals (pointing outward for front and back faces)
            const nx = Math.cos(theta);
            const ny = Math.sin(theta);
            this.normals.push(
                nx, ny, 0, // Front inner
                nx, ny, 0, // Front outer
                -nx, -ny, 0, // Back inner
                -nx, -ny, 0  // Back outer
            );

            // Add texture coordinates
            this.texCoords.push(
                i / this.slices, 0, // Front inner
                i / this.slices, 1, // Front outer
                i / this.slices, 0, // Back inner
                i / this.slices, 1  // Back outer
            );
        }

        // Create indices for the quads
        for (let i = 0; i < this.slices; i++) {
            const first = i * 4;
            const second = first + 1;
            const third = first + 2;
            const fourth = first + 3;
            const nextFirst = first + 4;
            const nextSecond = second + 4;

            // Front face (connect front inner and outer vertices)
            this.indices.push(first, second, nextFirst);
            this.indices.push(second, nextSecond, nextFirst);

            // Back face (connect back inner and outer vertices)
            this.indices.push(third, fourth, nextFirst + 2);
            this.indices.push(fourth, nextFirst + 3, nextFirst + 2);

            // Side face (inner edge)
            this.indices.push(first, nextFirst, third);
            this.indices.push(nextFirst, nextFirst + 2, third);

            // Side face (outer edge)
            this.indices.push(second, fourth, nextSecond);
            this.indices.push(fourth, nextFirst + 3, nextSecond);

            // Top face (connect front and back outer edges)
            this.indices.push(second, fourth, nextSecond);
            this.indices.push(fourth, nextFirst + 3, nextSecond);

            // Bottom face (connect front and back inner edges)
            this.indices.push(first, third, nextFirst);
            this.indices.push(third, nextFirst + 2, nextFirst);
        }

        // Tornar dupla face: duplicar os índices invertendo-os
        const invertedIndices = this.indices.map((v, i) => 
            (i % 3 === 0) ? this.indices[i] : this.indices[i - (i % 3) + (2 - (i % 3))]
        );
        this.indices = this.indices.concat(invertedIndices);


        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}