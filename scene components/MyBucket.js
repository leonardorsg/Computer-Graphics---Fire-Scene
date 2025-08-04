import { CGFobject, CGFappearance, CGFtexture, CGFshader } from "../../lib/CGF.js";
import { MyCylinder } from "../objects/MyCylinder.js";
import { MyCircle } from "../objects/MyCircle.js";
import { MyTorus } from "../objects/MyTorus.js";
import { MyArc } from "../objects/MyArc.js";

export class MyBucket extends CGFobject {
    constructor(scene) {
        super(scene);

        this.scene = scene;

        this.bucket = new MyCylinder(scene, 32, 1, false);
        this.bucketDetail1 = new MyTorus(scene, 0.1, 0.9, 16,16); // Optional detail for the bucket
        this.bucketDetail2 = new MyCylinder(scene, 32, 1, true); // Optional detail for the bucket
        this.rope = new MyCylinder(scene, 32, 1, false); // Optional rope for the bucket
        this.bucketBase = new MyCircle(scene, 32);
        this.water = new MyCircle(scene, 32);
        var angle = 295 * Math.PI / 180; // Angle for the bucket base
        this.handle = new MyArc(scene,0.1,0.2,angle,32, 0.1); // Custom rope/handle object

        this.isFull = true;

        this.waterShader = new CGFshader(scene.gl, "shaders/water.vert", "shaders/water.frag");
        this.waterShader.setUniformsValues({ normScale: 1, timeFactor: 0 });
        

        // Materials
        this.bucketMatDark = new CGFappearance(scene);
        this.bucketMatDark.setDiffuse(0.1, 0.4, 0.1, 1); // Darker green
        this.bucketMatDark.setSpecular(0.2, 0.2, 0.2, 1);
        this.bucketMatDark.setShininess(20);

        this.metalTex = new CGFtexture(scene, "textures/metal.png");

        this.bucketMat = new CGFappearance(scene);
        this.bucketMat.setAmbient(0.3, 0.3, 0.3, 1);
        this.bucketMat.setDiffuse(0.6, 0.6, 0.6, 1);
        this.bucketMat.setSpecular(0.8, 0.8, 0.8, 1);
        this.bucketMat.setShininess(100);
        this.bucketMat.setTexture(this.metalTex);
        this.bucketMat.setTextureWrap('REPEAT', 'REPEAT');
        

        this.waterMat = new CGFappearance(scene);
        this.waterMat.setDiffuse(0.2, 0.4, 1.0, 0.7); 
        this.waterMat.setSpecular(0.8, 0.8, 1.0, 0.8);
        this.waterMat.setShininess(80);
        this.texture = new CGFtexture(scene, "textures/waterTex.jpg");
		this.waterMat.setTexture(this.texture);
		this.waterMat.setTextureWrap('REPEAT', 'REPEAT');

		this.texture2 = new CGFtexture(scene, "textures/waterMap.jpg");
    }

    setFull(isFull) {
        this.isFull = isFull;
    }

    display() {
        const DEGREE_TO_RAD = Math.PI / 180.0;
        // Bucket container
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0);
        this.scene.scale(0.6, 0.8, 0.6);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.bucketMat.apply();
        this.bucket.display();
        this.scene.popMatrix();
        
        // Bucket detail (optional)
        this.scene.pushMatrix();
        this.scene.translate(0, -0.7, 0);
        this.scene.scale(0.65, 0.1, 0.65);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.bucketMat.apply();
        this.bucketDetail2.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, -0.03, 0);
        this.scene.scale(0.68, 0.4, 0.68);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.bucketMatDark.apply();
        this.bucketDetail1.display();
        this.scene.popMatrix();
        
        // Base

        this.scene.pushMatrix();
        this.scene.translate(0, -0.8, 0);
        this.scene.scale(0.6, 0.8, 0.6);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.bucketMat.apply();
        this.bucketBase.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();

        // Water (if full)
        if (this.isFull) {
            this.scene.setActiveShader(this.waterShader);
            this.scene.pushMatrix();
            this.texture2.bind(1);
            this.scene.scale(0.6, 0.8, 0.6);
            this.scene.translate(0, 0,0);
            this.scene.rotate(90 * DEGREE_TO_RAD, 1, 0, 0);
            this.waterMat.apply();
            this.water.display();
            this.scene.popMatrix();
            this.scene.setActiveShader(this.scene.defaultShader);
        }

        this.scene.popMatrix();

        // Cables / Ropes
        this.scene.pushMatrix();
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
        this.scene.scale(0.6, 0.7, 0.5);
        this.scene.translate(0, 0.8, 0);
        this.scene.rotate(DEGREE_TO_RAD * -60, 0, 0, 1);
        this.handle.display();
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0.75, 0);
        this.scene.scale(0.15, 0.15, 0.15);
        this.scene.rotate(DEGREE_TO_RAD * 90, 0, 1, 0);
        this.bucketMatDark.apply();
        this.bucketDetail1.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        //this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.translate(0, 0, 0.9);
        this.scene.scale(0.01, 0.01, 2.3);
        this.rope.display();
        this.scene.popMatrix();
        
    }

    updateWater(t) {
        this.waterShader.setUniformsValues({ timeFactor: t / 100 % 100 });
    }
}
