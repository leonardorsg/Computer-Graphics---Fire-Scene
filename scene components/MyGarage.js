import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyGarage extends CGFobject {
    constructor(scene, width, height, depth, wallColor = [0.9, 0.9, 0.9]) {
        super(scene);

        this.scene = scene;
        this.face = new MyPlane(scene, 1);
        this.width = width;
        this.height = height;
        this.depth = depth;

        // Material das paredes e base
        this.wallMaterial = new CGFappearance(scene);
        this.wallMaterial.setAmbient(...wallColor, 1);
        this.wallMaterial.setDiffuse(...wallColor, 1);
        this.wallMaterial.setSpecular(0.3, 0.3, 0.3, 1);
        this.wallMaterial.setShininess(20.0);
        this.wallMaterial.setTexture(new CGFtexture(scene, "textures/wall.jpg"));
        this.wallMaterial.setTextureWrap('REPEAT', 'REPEAT');

        // Textura da porta
        this.doorTexture = new CGFappearance(scene);
        this.doorTexture.setTexture(new CGFtexture(scene, "textures/garage3.png"));
        this.doorTexture.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');

        // Telhado (mantém textura)
        this.roofTexture = new CGFappearance(scene);
        this.roofTexture.setTexture(new CGFtexture(scene, "textures/wall.jpg"));
        this.roofTexture.setTextureWrap('REPEAT', 'REPEAT');
    }

    displayBox(x, y, z) {
        const { scene, face, wallMaterial, roofTexture } = this;

        // Frente
        scene.pushMatrix();
        scene.translate(x, y, z + this.depth / 2);
        scene.scale(this.width, this.height, 1);
        wallMaterial.apply();
        face.display();
        scene.popMatrix();

        // Trás
        scene.pushMatrix();
        scene.translate(x, y, z - this.depth / 2);
        scene.rotate(Math.PI, 0, 1, 0);
        scene.scale(this.width, this.height, 1);
        wallMaterial.apply();
        face.display();
        scene.popMatrix();

        // Esquerda
        scene.pushMatrix();
        scene.translate(x - this.width / 2, y, z);
        scene.rotate(-Math.PI / 2, 0, 1, 0);
        scene.scale(this.depth, this.height, 1);
        wallMaterial.apply();
        face.display();
        scene.popMatrix();

        // Direita
        scene.pushMatrix();
        scene.translate(x + this.width / 2, y, z);
        scene.rotate(Math.PI / 2, 0, 1, 0);
        scene.scale(this.depth, this.height, 1);
        wallMaterial.apply();
        face.display();
        scene.popMatrix();

        // Topo (telhado)
        scene.pushMatrix();
        scene.translate(x, y + this.height / 2, z);
        scene.rotate(-Math.PI / 2, 1, 0, 0);
        scene.scale(this.width, this.depth, 1);
        roofTexture.apply();
        face.display();
        scene.popMatrix();

        // Base (chão da garagem)
        scene.pushMatrix();
        scene.translate(x, y - this.height / 2, z);
        scene.rotate(Math.PI / 2, 1, 0, 0);
        scene.scale(this.width, this.depth, 1);
        wallMaterial.apply();
        face.display();
        scene.popMatrix();
    }

    display() {
        const x = 0, z = 0;
        const y = this.height / 2;

        this.displayBox(x, y, z);

        // Porta da frente
        this.scene.pushMatrix();
        const doorHeight = this.height * 0.7;
        const doorWidth = this.width * 0.6;
        const doorY = doorHeight / 2;
        const doorZ = z + this.depth / 2 + 0.01;

        this.scene.translate(x, doorY, doorZ);
        this.scene.scale(doorWidth, doorHeight, 1);
        this.doorTexture.apply();
        this.face.display();
        this.scene.popMatrix();
    }
}
