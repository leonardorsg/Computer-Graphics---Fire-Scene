import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MySphere } from "../objects/MySphere.js";
import { MyCylinder } from "../objects/MyCylinder.js";
import { MyUnitCubeQuad } from "../objects/MyUnitCubeQuad.js";
import { MyPyramid } from "../objects/MyPyramid.js";


export class MyHeliBody extends CGFobject {
    constructor(scene, helicopterMaterial, helipartMaterial) {
        super(scene);

        // Geometric parts
        this.nose = new MySphere(scene, 32, 16);
        this.body = new MyCylinder(scene, 32, 1);
        this.endBody = new MyPyramid(scene, 40, 20);
        this.tail = new MyCylinder(scene, 16, 1);
        this.engineCap = new MySphere(scene, 16, 8);
        this.window = new MySphere(scene, 16, 8);
        this.endTail = new MyPyramid(scene, 40, 8);
        this.stabilizer = new MyUnitCubeQuad(scene);
        this.endStabilizer = new MyPyramid(scene, 40, 20);
        // Materials
        this.blackMat = new CGFappearance(scene);
        this.blackMat.setDiffuse(0.1, 0.1, 0.1, 1);
        this.blackMat.setSpecular(0.5, 0.5, 0.5, 1);
        this.blackMat.setShininess(80);

    

        this.helicopterMaterial = helicopterMaterial;
        this.helipartMaterial = helipartMaterial;

       

        this.grayMat = new CGFappearance(scene);
        this.grayMat.setDiffuse(0.5, 0.5, 0.5, 1); // Gray
        this.grayMat.setSpecular(0.5, 0.5, 0.5, 1);
        this.grayMat.setShininess(50);
    }

    display() {
        const DEGREE_TO_RAD = Math.PI / 180;
        // Cockpit nose (front rounded)
        this.scene.pushMatrix();
        this.scene.translate(0, 1.0, 2.3);
        this.scene.scale(1.2, 1.3,2);
        this.helicopterMaterial.apply();
        this.nose.display();
        this.scene.popMatrix();

        // Body cylinder
        this.scene.pushMatrix();
        this.scene.translate(0, 1.0, 0);
        this.scene.scale(1.0, 1.0, 3);
        this.helipartMaterial.apply();
        this.body.display();
        this.scene.popMatrix();

        // Body end (back rounded)
        this.scene.pushMatrix();
        this.scene.translate(0, 1.0, 0);
        this.scene.rotate(-90 * DEGREE_TO_RAD, 1, 0, 0); // Rotate to face the back
        this.scene.scale(1.0, 1.0, 1);
        this.helipartMaterial.apply();
        this.endBody.display();
        this.scene.popMatrix();

        // Engine cap on top
        this.scene.pushMatrix();
        this.scene.translate(0, 2.2, 1);
        this.scene.scale(0.5, 0.5, 0.5);
        this.blackMat.apply();
        this.engineCap.display();
        this.scene.popMatrix();

        // Tail connector
        this.scene.pushMatrix();
        this.scene.translate(0, 1.0, -4.2);
        this.scene.scale(0.3, 0.3, 3.5);
        this.helipartMaterial.apply();
        this.tail.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 1.3, -4.2);
        this.scene.scale(0.1, 0.1, 3.8);
        this.helipartMaterial.apply();
        this.tail.display();
        this.scene.popMatrix();

        // Tail end (back rounded)
        this.scene.pushMatrix();
        this.scene.translate(0, 1.0, -4.2);
        this.scene.rotate(-90 * DEGREE_TO_RAD, 1, 0, 0); // Rotate to face the back
        this.scene.scale(0.3, 1, 0.3);
        this.helipartMaterial.apply();
        this.endTail.display();
        this.scene.popMatrix();

        // Tail fin (vertical)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.7, -3.0);
        this.scene.scale(0.01, 0.3, 0.1);
        this.grayMat.apply();
        this.stabilizer.display();
        this.scene.popMatrix();

        // Tail fin (horizontal)
        this.scene.pushMatrix();
        this.scene.translate(0, 1.1, -4.2);
        this.scene.scale(2, 0.03, 0.3);
        this.grayMat.apply();
        this.stabilizer.display();
        this.scene.popMatrix();

        // end stabilizer (triangular)
        this.scene.pushMatrix();
        this.scene.translate(-1, 1.25, -4.2); // Position above the motor
        this.scene.rotate(135 * DEGREE_TO_RAD, 1, 0, 0); // Rotate to face the right direction
        this.scene.scale(0.04, 0.24, 0.24); // Scale to make it smaller
        this.grayMat.apply(); // Apply gray material
        this.endStabilizer.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(1, 1.25, -4.2); // Position above the motor
        this.scene.rotate(135 * DEGREE_TO_RAD, 1, 0, 0); // Rotate to face the right direction
        this.scene.scale(0.04, 0.24, 0.24); // Scale to make it smaller
        this.grayMat.apply(); // Apply gray material
        this.endStabilizer.display();
        this.scene.popMatrix();


        /*
        // Front window
        this.scene.pushMatrix();
        this.scene.translate(0, 1.4, 2.0);
        this.scene.scale(0.8, 0.6, 0.1);
        this.windowMat.apply();
        this.window.display();
        this.scene.popMatrix();

        // Side windows
        this.scene.pushMatrix();
        this.scene.translate(-1.1, 1.4, 0.5);
        this.scene.scale(0.1, 0.5, 0.7);
        this.windowMat.apply();
        this.window.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(1.1, 1.4, 0.5);
        this.scene.scale(0.1, 0.5, 0.7);
        this.windowMat.apply();
        this.window.display();
        this.scene.popMatrix();
        */
    }
}
