import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MyCone } from "../objects/MyCone.js";
import { MyPyramid } from "../objects/MyPyramid.js";

export class MyTree extends CGFobject {
    constructor(scene, trunkRadius, trunkHeight, trunkColor, canopyHeight, canopyColor, numPyramids, rotationAngle, rotationAxis, trunkMaterial, canopyMaterial, trunkBurnedMaterial) {
        super(scene);
        this.curveFactor = 1.5 + Math.random() * 1.2;
        this.bendPower = 2 + Math.random(); // entre 1 e 2

        this.trunk = new MyCone(scene, 100, 100, rotationAngle * 3, rotationAxis, this.curveFactor, this.bendPower);
        let canopySlice = 4 + Math.random() * (8 - 4);
        let canopyStack = 2 + Math.random() * (4 - 2);
        this.canopy = new MyPyramid(this.scene, canopySlice, canopyStack);

        this.numPyramids = numPyramids;
        this.canopyHeight = canopyHeight;
        this.trunkHeight = trunkHeight;
        this.trunkRadius = trunkRadius;
        this.rotationAngle = rotationAngle || 0;
        this.rotationAxis = rotationAxis.toLowerCase() || "x";
        this.randomOffset = 0.3 + Math.random() * (0.5 - 0.3);

        this.trunkMaterial = trunkMaterial || new CGFappearance(scene);
        this.canopyMaterial = canopyMaterial || new CGFappearance(scene);
        this.trunkBurnedMaterial = trunkBurnedMaterial || new CGFappearance(scene); 

        // Precompute all canopy transforms
        this.canopyTransforms = [];
        let dx = 0, dz = 0;
        if (this.rotationAxis === 'x') dz = Math.tan(this.rotationAngle * Math.PI / 180);
        else if (this.rotationAxis === 'z') dx = Math.tan(this.rotationAngle * Math.PI / 180);

        for (let i = 0; i < this.numPyramids; i++) {
            const pyramidScale = Math.max(0.4, 1 - i * (1 / this.numPyramids));
            const y = (i + 1) / this.numPyramids;
            const tangentAngle = this.computeTangentAngle( this.rotationAxis, this.rotationAngle, y, this.curveFactor, this.bendPower);
            const verticalOffset = this.trunkHeight * this.randomOffset + (i * 0.55) * (this.canopyHeight / this.numPyramids);
            const yFactor = Math.pow(y, this.bendPower);
            const horizontalOffsetX = dx * yFactor * this.curveFactor * 0.6;
            const horizontalOffsetZ = dz * yFactor * this.curveFactor * 0.6;

            // Altura da base da copa no eixo Y (valor real entre 0 e 1)
            const yCurve = verticalOffset / (this.trunkHeight - this.randomOffset - 0.3);

            // Cálculo da envergadura horizontal (igual à usada no cone)
            let extraOffsetX = 0;
            let extraOffsetZ = 0;
            const curveAmount = this.curveFactor * Math.pow(yCurve, this.bendPower);

            if (this.rotationAxis === 'x') extraOffsetZ = Math.tan(this.rotationAngle * Math.PI / 180) * curveAmount;
            else if (this.rotationAxis === 'z') extraOffsetX = Math.tan(this.rotationAngle * Math.PI / 180) * curveAmount;

            this.canopyTransforms.push({
                scale: pyramidScale,
                translate: [
                    horizontalOffsetX + extraOffsetX, 
                    verticalOffset, 
                    horizontalOffsetZ + extraOffsetZ],
                angle: tangentAngle
            });
        }
    }

    display(burned) {
        this.scene.pushMatrix();
        // Display the trunk
        this.scene.pushMatrix();
        this.scene.translate(0, 0.05, 0);
        this.scene.scale(this.trunkRadius, this.trunkHeight - this.randomOffset - 0.3, this.trunkRadius);
        if(burned) this.trunkBurnedMaterial.apply();
        else this.trunkMaterial.apply();
        this.trunk.display();
        this.scene.popMatrix();

        
        if(!burned){
            // Display the canopies using precomputed transforms
            for (let i = 0; i < this.numPyramids; i++) {
                const t = this.canopyTransforms[i];
                this.scene.pushMatrix();
                this.scene.translate(...t.translate);
                this.scene.scale(t.scale, t.scale, t.scale);

                
                let dx = 0, dz = 0;
                const rotRad = this.rotationAngle * Math.PI / 180;

                if (this.rotationAxis === 'x') {
                    dz = Math.tan(rotRad);
                } else if (this.rotationAxis === 'z') {
                    dx = Math.tan(rotRad);
                }


                
                this.canopyMaterial.apply();
                this.canopy.display();
                this.scene.popMatrix();
            }
    }
        
        this.scene.popMatrix();
        
    }

    computeTangentAngle(rotationAxis, rotationAngle, y, curveFactor, bendPower) {
        const rotRad = rotationAngle * Math.PI / 180;
        const dy = 1;
        const dOffset = bendPower * Math.pow(y, bendPower - 1) * curveFactor;

        if (rotationAxis === 'x') {
            const dz = Math.tan(rotRad) * dOffset;
            return Math.atan2(dz, dy);
        } else if (rotationAxis === 'z') {
            const dx = Math.tan(rotRad) * dOffset;
            return Math.atan2(dx, dy);
        }

        return 0;
    }

}
