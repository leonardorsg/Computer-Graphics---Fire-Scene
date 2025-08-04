import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyWindow extends CGFobject {
    constructor(scene, texturePath) {
        super(scene);

        this.windowQuad = new MyPlane(scene, 1);

        this.material = new CGFappearance(scene);
        this.texture = new CGFtexture(scene, texturePath);
        this.material.setTexture(this.texture);
        this.material.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    }

    display() {
        this.scene.pushMatrix();
        this.material.apply();
        this.windowQuad.display();
        this.scene.popMatrix();
    }
}
