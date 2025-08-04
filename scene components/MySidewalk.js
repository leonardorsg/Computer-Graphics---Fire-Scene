import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyQuad } from "../objects/MyQuad.js";

export class MySidewalk extends CGFobject {
    constructor(scene, width = 1, depth = 1, height = 1, texture) {
        super(scene);
        this.quad = new MyQuad(scene);
        this.width = width;
        this.depth = depth;
        this.height = height;

        // Texture and material
        this.material = new CGFappearance(scene);
        this.material.setTexture(new CGFtexture(scene, texture));
        this.material.setTextureWrap('REPEAT', 'REPEAT');
        this.material.setAmbient(0.3, 0.3, 0.3, 1);
        this.material.setDiffuse(0.8, 0.8, 0.8, 1);
        this.material.setSpecular(0.1, 0.1, 0.1, 1);
        this.material.setShininess(10.0);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0); // Lay flat
        this.scene.scale(this.width, this.depth, this.height); // Scale to desired size
        this.material.apply();
        this.quad.display();
        this.scene.popMatrix();
    }
}
