import {CGFobject} from '../../lib/CGF.js';
/**
 * MyCylinder
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param hasCaps - Boolean to indicate if the cylinder has top and bottom caps
 */
export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks, hasCaps = true) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.hasCaps = hasCaps;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        let k = 0;
        let aux = 2 * Math.PI / this.slices;

        // Cylinder body
        for (let i = 0; i < this.slices; i++) {
            let x1 = Math.cos(i * aux);
            let y1 = Math.sin(i * aux);
            let x2 = Math.cos((i + 1) * aux);
            let y2 = Math.sin((i + 1) * aux);

            for (let j = 0; j <= this.stacks; j++) {
                let z = j / this.stacks;

                this.vertices.push(x1, y1, z, x2, y2, z);
                this.normals.push(x1, y1, 0, x2, y2, 0);

                if (j < this.stacks) {
                    this.indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
                }

                k += 2;
            }
        }

        if (this.hasCaps) {
            // Top cap
            let topCenterIndex = this.vertices.length / 3;
            this.vertices.push(0, 0, 1); // Center of the top cap
            this.normals.push(0, 0, 1);

            for (let i = 0; i < this.slices; i++) {
                let x = Math.cos(i * aux);
                let y = Math.sin(i * aux);
                this.vertices.push(x, y, 1);
                this.normals.push(0, 0, 1);

                if (i < this.slices - 1) {
                    this.indices.push(topCenterIndex, topCenterIndex + i + 1, topCenterIndex + i + 2);
                } else {
                    this.indices.push(topCenterIndex, topCenterIndex + i + 1, topCenterIndex + 1);
                }
            }

            // Bottom cap
            let bottomCenterIndex = this.vertices.length / 3;
            this.vertices.push(0, 0, 0); // Center of the bottom cap
            this.normals.push(0, 0, -1);

            for (let i = 0; i < this.slices; i++) {
                let x = Math.cos(i * aux);
                let y = Math.sin(i * aux);
                this.vertices.push(x, y, 0);
                this.normals.push(0, 0, -1);

                if (i < this.slices - 1) {
                    this.indices.push(bottomCenterIndex, bottomCenterIndex + i + 2, bottomCenterIndex + i + 1);
                } else {
                    this.indices.push(bottomCenterIndex, bottomCenterIndex + 1, bottomCenterIndex + i + 1);
                }
            }
        }

        // The defined indices (and corresponding vertices)
        // will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
    
    updateBuffers(complexity) {
        // Update logic if needed
    }
}
