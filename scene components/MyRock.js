import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MySphere } from "../objects/MySphere.js";

export class MyRock extends CGFobject {
  constructor(scene) {
    super(scene);
    this.rock = new MySphere(scene, 20, 20, 1);

    this.texture = new CGFappearance(scene);
    this.texture.setTexture(new CGFtexture(scene, "textures/rock.png"));
    this.texture.setAmbient(0.2, 0.2, 0.2, 1);
    this.texture.setDiffuse(0.6, 0.6, 0.6, 1);
    this.texture.setSpecular(0.1, 0.1, 0.1, 1);
    this.texture.setShininess(10);
  }

  display() {
    this.texture.apply();
    this.rock.display();
  }
}
