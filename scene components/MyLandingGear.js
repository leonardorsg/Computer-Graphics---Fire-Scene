import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MyCylinder } from "../objects/MyCylinder.js";

export class MyLandingGear extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;

        this.skid = new MyCylinder(scene, 16, 1); // smoother cylinder
        this.support = new MyCylinder(scene, 8, 1, false);

        this.metalMat = new CGFappearance(scene);
        this.metalMat.setDiffuse(0.2, 0.2, 0.2, 1);
        this.metalMat.setSpecular(0.8, 0.8, 0.8, 1);
        this.metalMat.setShininess(100);
    }

    display() {
        this.metalMat.apply();

        // Draw left skid (horizontal curved bar)
        this.scene.pushMatrix();
        this.scene.translate(-1.4, -0.1, 0);
        this.scene.scale(0.05, 0.05, 1.5);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.skid.display();
        this.scene.popMatrix();

        // Draw right skid
        this.scene.pushMatrix();
        this.scene.translate(1.4, -0.1, 0);
        this.scene.scale(0.05, 0.05, 1.5);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.skid.display();
        this.scene.popMatrix();

        // Left supports (front and rear)
        [0.8, -0.8].forEach(z => {
            this.scene.pushMatrix();
            this.scene.translate(-1.1, 0.4, z);
            this.scene.rotate(-Math.PI / 6, 0, 0, 1);
            this.scene.scale(0.04, 0.6, 0.04);
            this.support.display();
            this.scene.popMatrix();
        });

        // Right supports (front and rear)
        [0.8, -0.8].forEach(z => {
            this.scene.pushMatrix();
            this.scene.translate(1.1, 0.4, z);
            this.scene.rotate(Math.PI / 6, 0, 0, 1);
            this.scene.scale(0.04, 0.6, 0.04);
            this.support.display();
            this.scene.popMatrix();
        });
    }
}
