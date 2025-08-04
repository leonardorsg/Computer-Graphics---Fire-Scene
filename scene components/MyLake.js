import { CGFobject, CGFappearance, CGFtexture, CGFshader } from "../../lib/CGF.js";
import { MyLakeRocks } from "./MyLakeRocks.js";
import { MyLily } from "./MyLily.js";

export class MyLake extends CGFobject {
    constructor(scene) {
        super(scene);

        this.scene = scene;
        this.slices = 100;
        this.radius = 20;

        this.offsetU = 0;
        this.offsetV = 0;

        this.initBuffers();

        this.waterShader = new CGFshader(scene.gl, "shaders/water.vert", "shaders/water.frag");
        this.waterShader.setUniformsValues({ normScale: 1, timeFactor: 0 });
        this.texture2 = new CGFtexture(scene, "textures/lake.png");


        // Textura da água
        this.appearance = new CGFappearance(scene);
        this.appearance.setTexture(new CGFtexture(scene, "textures/waterTex.jpg"));
        this.appearance.setTextureWrap('REPEAT', 'REPEAT');

        this.appearance.setAmbient(0.1, 0.2, 0.4, 0.7);  
        this.appearance.setDiffuse(0.2, 0.5, 0.8, 0.7);   
        this.appearance.setSpecular(0.9, 0.9, 1.0, 1.0);
        this.appearance.setShininess(120.0);   
        
        this.rockMat = new CGFappearance(scene);
        this.rockMat.setTexture(new CGFtexture(scene, "textures/rock.png"));
        this.rockMat.setAmbient(0.2, 0.2, 0.2, 1);
        this.rockMat.setDiffuse(0.3, 0.3, 0.3, 1);
        this.rocks1 = new MyLakeRocks(scene,23, 20, this.rockMat);
        
        this.rockMat2 = new CGFappearance(scene);
        this.rockMat2.setTexture(new CGFtexture(scene, "textures/rock2.png"));
        this.rockMat2.setAmbient(0.2, 0.2, 0.2, 1);
        this.rockMat2.setDiffuse(0.3, 0.3, 0.3, 1);
        this.rocks2 = new MyLakeRocks(scene,22.5,20, this.rockMat2);

        this.lilies = [];
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const r = 7 + Math.random() * 8; // dentro do lago
            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;
            const scale = 0.8 + Math.random() * 0.7;
            const rot = Math.random() * 2 * Math.PI;
            this.lilies.push(new MyLily(this.scene, x, z, scale, 32, rot));
        }
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        this.radii = [];

        this.vertices.push(0, 0, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0.5);

        // Parameters for smooth, slightly more irregular outline
        const baseRadius = this.radius;
        const amp1 = 0.10 * baseRadius;
        const amp2 = 0.06 * baseRadius;
        const amp3 = 0.03 * baseRadius; // new, subtle high-frequency wave
        const freq1 = 2;
        const freq2 = 3;
        const freq3 = 7; // higher frequency for small bumps

        for (let i = 0; i <= this.slices; i++) {
            const angle = i * 2 * Math.PI / this.slices;
            // Add a third, subtle, higher-frequency wave for more irregularity
            const wave = Math.sin(angle * freq1) * amp1
                       + Math.cos(angle * freq2) * amp2
                       + Math.sin(angle * freq3) * amp3;
            const r = baseRadius + wave;
            this.radii.push(r);

            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;

            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0);
            this.texCoords.push((x / (2 * baseRadius)) + 0.5, (z / (2 * baseRadius)) + 0.5);

            if (i > 0) {
                this.indices.push(0, i, i + 1);
                this.indices.push(0, i + 1, i);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    update(t) {
        this.offsetU = (t * 0.00005) % 1;
        this.offsetV = (t * 0.00003) % 1;

        for (let i = 0; i <= this.slices; i++) {
            const angle = i * 2 * Math.PI / this.slices;
            const r = this.radii[i];

            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;

            this.texCoords[i + 1] = [
                ((x / (2 * this.radius)) + 0.5 + this.offsetU) % 1,
                ((z / (2 * this.radius)) + 0.5 + this.offsetV) % 1
            ];
        }

        this.waterShader.setUniformsValues({ timeFactor: t / 100 % 100 });
    }

    display() {
        this.scene.setActiveShader(this.waterShader);
        this.scene.pushMatrix();
        this.texture2.bind(1);
        this.appearance.apply();
        super.display();
        this.scene.popMatrix();
        this.scene.setActiveShader(this.scene.defaultShader);

        this.rocks1.display();
        this.rocks2.display();

        const now = Date.now();
        for (const lily of this.lilies) lily.display(now);
    }
}
