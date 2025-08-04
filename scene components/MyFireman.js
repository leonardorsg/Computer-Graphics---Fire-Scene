import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyFireman extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.plane = new MyPlane(scene, 1);

        // Textura da frente
        this.frontTex = new CGFappearance(scene);
        this.frontTex.setTexture(new CGFtexture(scene, "textures/firefighter.png"));
        this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');

        // Textura das costas
        this.backTex = new CGFappearance(scene);
        this.backTex.setTexture(new CGFtexture(scene, "textures/firefighter.png"));
        this.backTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    }

    display() {
        this.scene.pushMatrix();
        this.scene.scale(5, 7, 1);

        // Frente
        this.scene.pushMatrix();
        this.frontTex.apply();
        this.plane.display();
        this.scene.popMatrix();

        // Costas
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.backTex.apply();
        this.plane.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }
}
