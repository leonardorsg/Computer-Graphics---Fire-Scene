import { CGFobject, CGFappearance } from "../../lib/CGF.js";
import { MySphere } from "../objects/MySphere.js";

export class MySmoke extends CGFobject {
  constructor(scene, x, z) {
    super(scene);
    this.scene = scene;
    this.x = x;
    this.z = z;
    this.y = -19.5;

    this.alpha = 1.0;
    this.elapsed = 0;
    this.lifetime = 4000;

    this.spheres = [];

    for (let i = 0; i < 3; i++) {
      this.spheres.push({
        offsetX: (Math.random() - 0.5) * 1.2,
        offsetZ: (Math.random() - 0.5) * 1.2,
        offsetY: i * 0.4,
        radius: 1.0 + Math.random() * 0.5
      });
    }

    this.material = new CGFappearance(scene);
    this.material.setAmbient(0.4, 0.4, 0.4, 1);
    this.material.setDiffuse(0.6, 0.6, 0.6, 1);
    this.material.setSpecular(0.0, 0.0, 0.0, 1);
    this.material.setShininess(10);

    this.sphere = new MySphere(scene, 10, 10, 1);
  }

  update(dt) {
    this.elapsed += dt;
    this.y += dt * 0.0012;
    this.alpha = Math.max(0, 1 - this.elapsed / this.lifetime);

    this.material.setAmbient(0.4, 0.4, 0.4, this.alpha);
    this.material.setDiffuse(0.6, 0.6, 0.6, this.alpha);
    this.material.setSpecular(0.0, 0.0, 0.0, this.alpha);
  }

  isDead() {
    return this.alpha <= 0;
  }

  display() {
    if (this.alpha <= 0) return;

    this.scene.gl.enable(this.scene.gl.BLEND);
    this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
    this.scene.gl.disable(this.scene.gl.CULL_FACE);

    for (let s of this.spheres) {
      this.scene.pushMatrix();
      this.scene.translate(
        this.x + s.offsetX,
        this.y + s.offsetY,
        this.z + s.offsetZ
      );
      this.scene.scale(s.radius, s.radius, s.radius);
      this.material.apply();
      this.sphere.display();
      this.scene.popMatrix();
    }

    this.scene.gl.enable(this.scene.gl.CULL_FACE);
    this.scene.gl.disable(this.scene.gl.BLEND);
  }
}
