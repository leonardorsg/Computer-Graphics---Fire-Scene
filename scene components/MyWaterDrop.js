import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MySphere } from "../objects/MySphere.js";  


export class MyWaterDrop extends CGFobject {
  /**
   * @param {MyScene} scene
   * @param {number} x  Posição inicial
   * @param {number} y
   * @param {number} z
   */
  constructor(scene, x, y, z) {
    super(scene);

    // ‑‑‑ parâmetros de animação ‑‑‑
    this.pos   = [x, y, z];
    this.speed = 0.2 + Math.random() * 0.15;  
    this.alpha = 1.0;                        
    this.fade  = 0.0008;                     

    this.mesh  = new MySphere(scene, 8, 8, 1);

    this.mat = new CGFappearance(scene);
    this._updateMaterial();
  }

  update(dt) {
    // desce
    this.pos[1] -= this.speed * dt / 10.0;

    // fade‑out
    this.alpha -= this.fade * dt;
    if (this.alpha < 0) this.alpha = 0;

    this._updateMaterial();
  }

  isDead() {
    return this.alpha === 0 || this.pos[1] < -20;   
  }

  display() {
    if (this.alpha === 0) return;

    this.scene.pushMatrix();
    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);

    this.scene.translate(...this.pos);
    this.scene.scale(0.3, 0.3, 0.3);       
    this.mat.apply();
    this.mesh.display();

    this.scene.gl.disable(this.scene.gl.BLEND);
    this.scene.popMatrix();
  }

  _updateMaterial() {
    const r = 0.5, g = 0.7, b = 1.0;        
    this.mat.setAmbient (r, g, b, this.alpha);
    this.mat.setDiffuse (r, g, b, this.alpha);
    this.mat.setSpecular(0.8, 0.9, 1.0, this.alpha);
    this.mat.setShininess(50);
  }
}
