import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyTorus } from '../objects/MyTorus.js'; 
import { MyUnitCubeQuad } from '../objects/MyUnitCubeQuad.js'; // Assuming you have a unit cube quad class
import { MyPyramid } from '../objects/MyPyramid.js';

export class MyBackMotor extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.initBuffers();
        this.backMotor = new MyTorus(scene, 0.2, 0.7, 16, 16); // Donut-like object
        this.verticalRudder = new MyUnitCubeQuad(scene); // Vertical stabilizer
        this.RudderTail = new MyPyramid(scene, 40, 20); // Tail of the vertical stabilizer
        this.grayMat = new CGFappearance(scene);
        this.grayMat.setDiffuse(0.5, 0.5, 0.5, 1); // Gray
        this.grayMat.setSpecular(0.5, 0.5, 0.5, 1);
        this.grayMat.setShininess(50);
    }

    initBuffers() {
        // Initialize the buffers for the back motor here
    }

    display() {
        const DEGREE_TO_RADIAN = Math.PI / 180.0;
        // Back motor (donut)
        this.scene.pushMatrix();
        
        this.scene.rotate(90 * DEGREE_TO_RADIAN, 0, 1, 0); // Rotate it to face the right direction
        this.scene.scale(0.7, 0.7, 0.5); // Scale it down
        this.grayMat.apply(); // Apply gray material
        this.backMotor.display();
        this.scene.popMatrix();

         // Vertical rudder
         this.scene.pushMatrix();
         this.scene.translate(0, 1, -0.1); // Position above the motor
         this.scene.scale(0.05, 1, 0.37); // Scale to make it thin and tall
         this.verticalRudder.display();
         this.scene.popMatrix();
 
         // Tail of the vertical stabilizer
            this.scene.pushMatrix();
            this.scene.translate(0, 0.9, 0.3); // Position above the motor
            this.scene.rotate(-110.5 * DEGREE_TO_RADIAN, 1, 0, 0); // Rotate to face the right direction
            this.scene.scale(0.08, 0.6, 0.6); // Scale to make it smaller
            this.grayMat.apply(); // Apply gray material
            this.RudderTail.display();
            this.scene.popMatrix();

        
    }

}