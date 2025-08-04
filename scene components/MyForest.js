import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyTree } from "./MyTree.js";

export class MyForest extends CGFobject {
    constructor(scene, rows, cols, areaWidth, areaHeight, trunkMaterial, canopyMaterials) {
        super(scene);
        this.trees = [];
        this.rows = rows;
        this.cols = cols;
        this.areaWidth = areaWidth;
        this.areaHeight = areaHeight;

        var trunkBurnedMaterial = new CGFappearance(scene);
        trunkBurnedMaterial.setAmbient(0.2, 0.2, 0.2, 1);
        trunkBurnedMaterial.setDiffuse(0.2, 0.2, 0.2, 1);
        trunkBurnedMaterial.setSpecular(0.2, 0.2, 0.2, 1);
        trunkBurnedMaterial.loadTexture("textures/burned.jpg");
        trunkBurnedMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Generate trees
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                var canopyMaterial = canopyMaterials[Math.floor(Math.random() * canopyMaterials.length)];
                const x = (i + Math.random() - 0.8) * (areaWidth / rows);
                const z = (j + Math.random() - 0.8) * (areaHeight / cols);
                const trunkRadius = 0.4 + Math.random() * 0.1;
        
                const numPyramids = 3 + Math.floor(Math.random() * 8); // 1, 2, 3, or 4 canopies
                const randomScale = 0.5 + Math.random() * 0.5; // Random scale between 0.5 and 1.0
                const canopyHeight = 0.5 * numPyramids * randomScale; // roughly 1.2 height per pyramid
                const trunkHeight = 1.2 + canopyHeight * 0.8; // trunk is at least 60% of canopy// fits nicely
                const trunkColor = [0.6, 0.3, 0.1]; // Brown
                const canopyColor = [
                    0.1 + Math.random() * 0.2,
                    0.6 + Math.random() * 0.3,
                    0.1
                ];
                canopyMaterial.setAmbient(...canopyColor, 1.0);
                canopyMaterial.setDiffuse(...canopyColor, 1.0);
                canopyMaterial.setSpecular(0, 0, 0, 1);

                trunkMaterial.setAmbient(...trunkColor, 1.0);
                trunkMaterial.setDiffuse(...trunkColor, 1.0);
                const rotationAngle = 5 + Math.random() * 10;
                const rotationAxis = Math.random() < 0.5 ? 'x' : 'z';
        
                const tree = new MyTree(
                    scene,
                    trunkRadius,
                    trunkHeight,
                    trunkColor,
                    canopyHeight,
                    canopyColor,
                    numPyramids,
                    rotationAngle,
                    rotationAxis,
                    trunkMaterial,
                    canopyMaterial,
                    trunkBurnedMaterial
                 
                );
                this.trees.push({ tree, x, z, burned: false, fireStartTime: null });
            }
        }
        
    }

    display() {
        for (const { tree, x, z, burned } of this.trees) {
            this.scene.pushMatrix();
            this.scene.translate(x, 0, z);
            tree.display(burned);
            this.scene.popMatrix();
        }
    }

    update(t, fires){
        for (const treeObj of this.trees) {
        // Verifica se há fogo próximo 
        const isFireNear = fires.some(fire =>
            fire.active &&
            Math.hypot(fire.x - treeObj.x, fire.z - treeObj.z) < fire.currentRadius
        );

        if (isFireNear) {
            if (treeObj.fireStartTime === null) {
                treeObj.fireStartTime = t;
            } else if (!treeObj.burned && t - treeObj.fireStartTime > 80000) {
                treeObj.burned = true;
            }
        } else {
            treeObj.fireStartTime = null; // reseta se o fogo sair de perto
        }
    }
    }
}