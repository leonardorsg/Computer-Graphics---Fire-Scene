import { CGFappearance, CGFobject } from "../../lib/CGF.js";
import { MyBlade } from "./MyBlade.js"

export class MyRotor extends CGFobject {
    constructor(scene, bladeCount) {
        super(scene);
        this.blades = [];
        this.bladeAngle = 0;
        
        // Create multiple blades
        for(let i=0; i<bladeCount; i++) {
            this.blades.push(new MyBlade(scene));
        }
    }
    
    update(angle) {
        this.bladeAngle = angle;
    }
    
    display() {
        this.blades.forEach((blade, i) => {
            this.scene.pushMatrix();
            const angle = i * (2*Math.PI/this.blades.length);
            this.scene.rotate(angle + this.bladeAngle, 0, 0, 1);
            this.scene.translate(0, 0, 2); // Blade length
            this.scene.scale(0.1, 0.05, 2);
            blade.display();
            this.scene.popMatrix();
        });
    }
}