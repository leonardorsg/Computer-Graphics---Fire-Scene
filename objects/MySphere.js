import { CGFobject } from '../../lib/CGF.js';

export class MySphere extends CGFobject {
	constructor(scene, slices, stacks, inside = false) {
		super(scene);
		this.radius = 1;
		this.slices = slices;
		this.stacks = stacks;
		this.inside = inside;
		this.initBuffers();
	}

	calculateVertexAttributes(stack, slice) {
		const theta = Math.PI * stack / this.stacks;
		const phi = 2 * Math.PI * slice / this.slices;

		const sinTheta = Math.sin(theta);
		const cosTheta = Math.cos(theta);
		const sinPhi = Math.sin(phi);
		const cosPhi = Math.cos(phi);

		const x = this.radius * cosPhi * sinTheta;
		const y = this.radius * cosTheta;
		const z = this.radius * sinPhi * sinTheta;
		const u = 1 - slice / this.slices;
		const v = stack / this.stacks;

		return [x, y, z, u, v];
	}

	initBuffers() {
		const vertices = [];
		const normals = [];
		const texCoords = [];
		const indices = [];

		for (let stack = 0; stack <= this.stacks; stack++) {
			for (let slice = 0; slice <= this.slices; slice++) {
				const [x, y, z, u, v] = this.calculateVertexAttributes(stack, slice);
				vertices.push(x, y, z);

				// Inverter normais se for para ver por dentro
				const nx = this.inside ? -x : x;
				const ny = this.inside ? -y : y;
				const nz = this.inside ? -z : z;
				normals.push(nx, ny, nz);

				texCoords.push(u, v);
			}
		}

		for (let stack = 0; stack < this.stacks; stack++) {
			for (let slice = 0; slice < this.slices; slice++) {
				let topLeft     = stack * (this.slices + 1) + slice;
				let topRight    = topLeft + 1;
				let bottomLeft  = topLeft + this.slices + 1;
				let bottomRight = bottomLeft + 1;

				if (this.inside) {
					indices.push(topLeft, bottomLeft, topRight);
					indices.push(bottomLeft, bottomRight, topRight);
				} else {
					indices.push(topRight, bottomLeft, topLeft);
					indices.push(topRight, bottomRight, bottomLeft);
				}
			}
		}

		this.vertices = vertices;
		this.normals = normals;
		this.texCoords = texCoords;
		this.indices = indices;
		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}
}
