import { CGFobject } from '../../lib/CGF.js';

export class MyTriangle extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {

        this.vertices = [
            // Front face vertices
            0, 0, 0,  // Vertex 0
            2, 0, 0,  // Vertex 1
            0, 2, 0,  // Vertex 2

        ];

        this.indices = [
            0, 1, 2,  // Front face
            2, 1, 0   // Back face (indices reversed to maintain correct winding order)
        ];

        this.normals = [
            // Normals for front face (pointing out of the screen)
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
        ];

        this.texCoords = [
            0, 0.5,
            0.5, 1,
            0, 1
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}
