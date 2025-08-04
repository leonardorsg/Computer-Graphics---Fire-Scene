import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { CGFtexture } from "../../lib/CGF.js";

import { MyWindow } from "./MyWindow.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyBuilding extends CGFobject {
    constructor(scene, width, numFloorsSide, windowsPerFloor, windowTexture, color) {
        super(scene);

        this.scene = scene;
        this.totalWidth = width;
        this.numFloorsSide = numFloorsSide;
        this.windowsPerFloor = windowsPerFloor;
        this.windowTexture = windowTexture;
        this.color = color;

        this.centralFloors = numFloorsSide + 1;
        this.sideWidth = 0.75 * (width / 3);
        this.centralWidth = width / 3;
        this.depth = this.centralWidth;
        this.floorHeight = 1;

        this.buildingMaterial = new CGFappearance(scene);
        this.buildingMaterial.setAmbient(...color, 1.0);
        this.buildingMaterial.setDiffuse(...color, 1.0);
        this.buildingMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.buildingMaterial.setShininess(10.0);
        this.buildingMaterial.setTexture(new CGFtexture(scene, "textures/wall.jpg")); 
        this.buildingMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        this.face = new MyPlane(scene, 1);
        this.window = new MyWindow(scene, windowTexture);
        this.sign = new MyWindow(scene, "textures/bombeiros.png");
        this.heliportSign = new MyWindow(scene, "textures/heliporto.png");
        this.door = new MyWindow(scene, "textures/door.png");

        this.heliportState = "H"; // ou "UP" ou "DOWN"
        this.heliportTextures = {
            H: new MyWindow(scene, "textures/heliporto.png"),
            UP: new MyWindow(scene, "textures/heliporto_up.png"),
            DOWN: new MyWindow(scene, "textures/heliporto_down.png"),
        };
        
        this.heliportLightsPhase = 0;
        this.textureBlinkTimer = 0;
        this.blinkInterval = 1000; 
        this.lastBlinkTime = 0;
        this.currentBlinkTexture = "H";
        this._prevState = "H";
        this._blendFactor = 0.0;
        
    }

    displayBox(x, y, z, width, height, depth) {
        const { scene, face, buildingMaterial } = this;
    
        // Frente
        scene.pushMatrix();
        scene.translate(x, y, z + depth / 2);
        scene.scale(width, height, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    
        // Trás
        scene.pushMatrix();
        scene.translate(x, y, z - depth / 2);
        scene.rotate(Math.PI, 0, 1, 0); 
        scene.scale(width, height, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    
        // Lado esquerdo
        scene.pushMatrix();
        scene.translate(x - width / 2, y, z);
        scene.rotate(-Math.PI / 2, 0, 1, 0); 
        scene.scale(depth, height, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    
        // Lado direito
        scene.pushMatrix();
        scene.translate(x + width / 2, y, z);
        scene.rotate(Math.PI / 2, 0, 1, 0); 
        scene.scale(depth, height, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    
        // Topo
        scene.pushMatrix();
        scene.translate(x, y + height / 2, z);
        scene.rotate(-Math.PI / 2, 1, 0, 0);
        scene.scale(width, depth, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    
        // Base
        scene.pushMatrix();
        scene.translate(x, y - height / 2, z);
        scene.rotate(Math.PI / 2, 1, 0, 0); 
        scene.scale(width, depth, 1);
        buildingMaterial.apply();
        face.display();
        scene.popMatrix();
    }

    updateHeliportBlink(currentTime) {
        if (this.heliportState === "UP" || this.heliportState === "DOWN") {
            if (currentTime - this.lastBlinkTime > this.blinkInterval) {
                this.currentBlinkTexture = this.currentBlinkTexture === "H" ? this.heliportState : "H";
                this.lastBlinkTime = currentTime;
            }
        } else {
            this.currentBlinkTexture = "H";
        }
    }
    

    display() {
        this.scene.pushMatrix();
        this.scene.translate(-15, 0, -5);

        const spacing = this.centralWidth * 0.8;

        this.displaySideModule(-spacing);
        this.displayCenterModule();
        this.displaySideModule(spacing);
    
        this.scene.popMatrix();
    }

    displaySideModule(xOffset) {
        const height = this.numFloorsSide * this.floorHeight;
        this.displayBox(xOffset, height / 2, 0, this.sideWidth, height, this.depth);

        for (let floor = 0; floor < this.numFloorsSide; floor++) {
            for (let col = 0; col < this.windowsPerFloor; col++) {
                this.scene.pushMatrix();
                const y = (floor + 0.5) * this.floorHeight;
                const windowSpacing = this.sideWidth / (this.windowsPerFloor + 1);
                const x = xOffset + (-this.sideWidth / 2) + (col + 1) * windowSpacing;
                const z = this.depth / 2 + 0.01;
                this.scene.translate(x, y, z);
                this.scene.scale(0.5, 0.5, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }
    }

    displayCenterModule() {
        const height = this.centralFloors * this.floorHeight;
        this.displayBox(0, height / 2, 0, this.centralWidth, height, this.depth);

        // Porta
        this.scene.pushMatrix();
        const doorHeight = 0.8;
        const doorWidth = 0.6;
        const doorY = doorHeight / 2;
        const doorZ = this.depth / 2 + 0.01;
        this.scene.translate(0, doorY, doorZ);
        this.scene.scale(doorWidth, doorHeight, 1);
        this.door.display(); 
        this.scene.popMatrix();


        // Letreiro
        this.scene.pushMatrix();
        const signY = 1.0;
        const signWidth = 1.5;
        const signHeight = 0.4;
        this.scene.translate(0, signY, doorZ + 0.01);
        this.scene.scale(signWidth, signHeight, 1);
        this.sign.display();
        this.scene.popMatrix();

        // Janelas
        for (let floor = 1; floor < this.centralFloors; floor++) {
            for (let col = 0; col < this.windowsPerFloor; col++) {
                this.scene.pushMatrix();
                const y = (floor + 0.5) * this.floorHeight;
                const windowSpacing = this.centralWidth / (this.windowsPerFloor + 1);
                const x = (-this.centralWidth / 2) + (col + 1) * windowSpacing;
                const z = this.depth / 2 + 0.01;
                this.scene.translate(x, y, z);
                this.scene.scale(0.5, 0.5, 1);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        // Heliporto

        const heliportY = height + 0.03;
        const heliportSize = Math.min(this.centralWidth, this.depth) * 0.6;
        const platformHeight = 0.15;

        // 1. Plataforma (base elevada do heliporto)
        this.scene.pushMatrix();
        this.scene.translate(0, heliportY + platformHeight / 2, 0);
        this.scene.scale(heliportSize, platformHeight, heliportSize);
        this.buildingMaterial.apply();
        this.face.display(); 
        this.scene.popMatrix();

        const sideHeight = platformHeight;
        const sideWidth = heliportSize;
        const sideDepth = heliportSize;

        // Frente
        this.scene.pushMatrix();
        this.scene.translate(0, heliportY + sideHeight / 2, sideDepth / 2);
        this.scene.scale(sideWidth, sideHeight, 1);
        this.buildingMaterial.apply();
        this.face.display();
        this.scene.popMatrix();

        // Trás
        this.scene.pushMatrix();
        this.scene.translate(0, heliportY + sideHeight / 2, -sideDepth / 2);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(sideWidth, sideHeight, 1);
        this.buildingMaterial.apply();
        this.face.display();
        this.scene.popMatrix();

        // Esquerda
        this.scene.pushMatrix();
        this.scene.translate(-sideWidth / 2, heliportY + sideHeight / 2, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.scene.scale(sideDepth, sideHeight, 1);
        this.buildingMaterial.apply();
        this.face.display();
        this.scene.popMatrix();

        // Direita
        this.scene.pushMatrix();
        this.scene.translate(sideWidth / 2, heliportY + sideHeight / 2, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(sideDepth, sideHeight, 1);
        this.buildingMaterial.apply();
        this.face.display();
        this.scene.popMatrix();

        // 2. Textura do heliporto em cima da plataforma
        this.scene.pushMatrix();
        this.scene.translate(0, heliportY + platformHeight + 0.001, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(heliportSize, heliportSize, 1); 

        const shader = this.scene.heliportShader;
        this.scene.setActiveShader(shader);

        this.scene.heliportTextureH.bind(0); 

        if (this.heliportState === "UP") {
            this.scene.heliportTextureUP.bind(1);
        } else if (this.heliportState === "DOWN") {
            this.scene.heliportTextureDOWN.bind(1);
        } else {
            this.scene.heliportTextureH.bind(1); 
        }

        // === Piscar constante ===
        const time = Date.now(); 
        this._blendFactor = 0.5 + 0.5 * Math.sin(time / 200);
        shader.setUniformsValues({ uBlendFactor: this._blendFactor });

        this.face.display();
        this.scene.setActiveShader(this.scene.defaultShader);
        this.scene.popMatrix();


        // 3. Luzes na base do topo
        const lightSize = 0.5;
        const lightY = 0.02;
        const radius = this.centralWidth * 0.35;

        const directions = [
            [-radius, -radius], 
            [ radius, -radius],
            [-radius,  radius], 
            [ radius,  radius]
          ];

        const phase = this.heliportLightsPhase;
        const intensity = 0.5 + 0.5 * Math.sin(phase);

        const lightMat = new CGFappearance(this.scene);
        lightMat.setAmbient(0.0, 0.0, 0.0, 1.0);
        lightMat.setDiffuse(intensity, intensity, 0, 1.0);
        lightMat.setEmission(intensity, intensity, 0, 1.0);
        lightMat.setShininess(10.0);

        for (let [lx, lz] of directions) {
            this.scene.pushMatrix();
            this.scene.translate(lx, heliportY + lightY, lz); 
            this.scene.rotate(-Math.PI / 2, 1, 0, 0); 
            this.scene.scale(lightSize, lightSize, 1);
            lightMat.apply();
            this.face.display();
            this.scene.popMatrix();
        }
        

        
    }
}
