import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyCircle } from "../objects/MyCircle.js";

export class MyLily extends CGFobject {
    /**
     * 
     * @param {CGFscene} scene 
     * @param {number} x - X position on the lake
     * @param {number} z - Z position on the lake
     * @param {number} radius - Lily pad radius
     * @param {number} slices - Number of slices for the circle
     * @param {number} rotation - Rotation in radians
     */
    constructor(scene, x, z, radius = 1.1, slices = 32, rotation = 0) {
        super(scene);
        this.x = x;
        this.z = z;
        this.radius = radius;
        this.rotation = rotation;

        this.circle = new MyCircle(scene, slices);

        // Lily pad material (green, slightly shiny)
        this.material = new CGFappearance(scene);
        this.material.setTexture(new CGFtexture(scene, "textures/lily.jpg"));
        this.material.setTextureWrap('REPEAT', 'REPEAT');
        this.material.setAmbient(1, 1, 1, 1.0);
        this.material.setDiffuse(0.2, 0.6, 0.2, 1.0);
        this.material.setSpecular(0.1, 0.2, 0.1, 1.0);
        this.material.setShininess(10.0);
    }

    display(time = 0) {
        // Only horizontal oscillation (X and Z), no vertical movement
        const floatX = 0.3 * Math.sin(time * 0.0007 + this.z);
        const floatZ = 0.3 * Math.cos(time * 0.0006 + this.x);
        const DEGREE_TO_RAD = Math.PI / 180.0;


        this.scene.pushMatrix();
        this.scene.translate(this.x + floatX, 0.5, this.z + floatZ); // Fixed Y
        this.scene.rotate(90 * DEGREE_TO_RAD, 1, 0, 0); // Horizontal and facing up
        this.scene.scale(this.radius, this.radius, 1);
        this.material.apply();
        this.circle.display();
        this.scene.popMatrix();
    }
}