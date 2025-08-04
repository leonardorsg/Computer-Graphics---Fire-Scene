import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyUnitCubeQuad } from '../objects/MyUnitCubeQuad.js';

export class MyBlade extends CGFobject {
    constructor(scene) {
        super(scene);
        this.blade = new MyUnitCubeQuad(scene); // Simple rectangular blade
        
        // Material
        this.bladeMat = new CGFappearance(scene);
        this.bladeMat.setDiffuse(0.1, 0.1, 0.1, 1); // Dark color
        this.bladeMat.setSpecular(0.4, 0.4, 0.4, 1);
    }

    display() {
        this.scene.pushMatrix();
        
        // Blade shape adjustments
        this.scene.scale(15, 2, 0.15); // ➡️ mais longo e fino
        this.scene.rotate(Math.PI/2, 0, 1, 0); // Orient forward
        
        // Aerodynamic twist (slight angle)
        this.scene.rotate(Math.PI/12, 1, 0, 0);
        
        this.bladeMat.apply();
        this.blade.display();
        this.scene.popMatrix();
    }
}