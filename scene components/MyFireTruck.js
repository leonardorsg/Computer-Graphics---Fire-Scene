import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyPlane } from "../objects/MyPlane.js";

export class MyFireTruck extends CGFobject {
  constructor(scene) {
    super(scene);

    this.scene = scene;
    this.face = new MyPlane(scene, 1);

    this.frontTex = new CGFappearance(scene);
    this.frontTex.setTexture(new CGFtexture(scene, "textures/firetruck_front.png"));
    this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    this.frontTex.setEmission(1, 1, 1, 1); 
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);


    this.backTex = new CGFappearance(scene);
    this.backTex.setTexture(new CGFtexture(scene, "textures/firetruck_back.png"));
    this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    this.frontTex.setEmission(1, 1, 1, 1); 
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);


    this.sideTex = new CGFappearance(scene);
    this.sideTex.setTexture(new CGFtexture(scene, "textures/firetruck_side.png"));
    this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    this.frontTex.setEmission(1, 1, 1, 1); 
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);


    this.topTex = new CGFappearance(scene);
    this.topTex.setTexture(new CGFtexture(scene, "textures/firetruck_top.png"));
    this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    this.frontTex.setEmission(1, 1, 1, 1); 
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);


    this.bottomTex = new CGFappearance(scene);
    this.bottomTex.setTexture(new CGFtexture(scene, "textures/firetruck_base.png"));
    this.frontTex.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
    this.frontTex.setEmission(1, 1, 1, 1); 
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);

  }

  display() {
    const s = this.scene;
    s.gl.disable(s.gl.CULL_FACE);
  
    const length = 2.5;
    const height = 1.2;
    const width = 1.0;
    const ε = 0.001;
  
    // === Lado Direito ===
    s.pushMatrix();
    s.translate(0, height / 2, -width / 2 - ε);
    s.rotate(Math.PI, 1, 0, 0);
    s.rotate(Math.PI, 0, 0, 1);
    s.scale(-length, height, 1);
    this.sideTex.apply();
    this.face.display();
    s.popMatrix();
  
    // === Lado Esquerdo ===
    s.pushMatrix();
    s.translate(0, height / 2, width / 2 + ε);
    s.scale(length, height, 1);
    this.sideTex.apply();
    this.face.display();
    s.popMatrix();
  
    // === Frente ===
    s.pushMatrix();
    s.translate(length / 2 + ε, height / 2, 0);
    s.rotate(-Math.PI / 2, 0, 1, 0);
    s.scale(width, height, 1);
    this.frontTex.apply();
    this.face.display();
    s.popMatrix();
  
    // === Trás ===
    s.pushMatrix();
    s.translate(-length / 2 - ε, height / 2, 0);
    s.rotate(Math.PI / 2, 0, 1, 0);
    s.scale(width, height, 1);
    this.backTex.apply();
    this.face.display();
    s.popMatrix();
  
    // === Topo ===
    s.pushMatrix();
    s.translate(0, height + ε, 0);
    s.rotate(-Math.PI / 2, 1, 0, 0);
    s.scale(length, width, 1);
    this.topTex.apply();
    this.face.display();
    s.popMatrix();
  
    // === Base ===
    // s.pushMatrix();
    // s.translate(0, 0 - ε, 0);
    // s.rotate(Math.PI / 2, 1, 0, 0);
    // s.scale(length, width, 1);
    // this.bottomTex.apply();
    // this.face.display();
    // s.popMatrix();
  
    s.gl.enable(s.gl.CULL_FACE);
  }
  
  
}
