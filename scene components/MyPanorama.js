import { CGFobject, CGFappearance, CGFshader, CGFtexture } from "../../lib/CGF.js";
import { MySphere } from "../objects/MySphere.js";

export class MyPanorama extends CGFobject {
    constructor(scene) {
        super(scene);
        this.sphere = new MySphere(scene, 200, 200, true); 
        
        this.skyShader = new CGFshader(this.scene.gl, "shaders/sky.vert", "shaders/sky.frag");
        this.skyShader.setUniformsValues({ time: 0, uSampler2: 1, uSampler: 0 });
        this.skyTexture = new CGFtexture(this.scene, "textures/panorama.jpg");
        this.cloudTexture = new CGFtexture(this.scene, "textures/clouds.png");

        this.material = new CGFappearance(this.scene);
        this.material.setEmission(1,1,1,1);
        this.material.loadTexture("textures/panorama.jpg");
        this.material.setTextureWrap('REPEAT', 'REPEAT');

    
    }

    display() {
        this.scene.setActiveShader(this.skyShader);

        this.cloudTexture.bind(1);
        this.skyTexture.bind(0);
        this.material.apply();
        this.scene.pushMatrix();
        
        const camPos = this.scene.camera.position;
        this.scene.translate(camPos[0], 10, camPos[2]);
        this.scene.scale(200, 200, 200); // Scale the sphere to cover the entire scene

        this.sphere.display();
        this.scene.popMatrix();
        this.scene.setActiveShader(this.scene.defaultShader); // Reset to default shader
    }

    update(t){
        this.skyShader.setUniformsValues({
        timeFactor: t / 1000 % 1000,
        });
    }
}
