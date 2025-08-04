import { CGFobject, CGFappearance, CGFtexture } from "../../lib/CGF.js";
import { MyCircle } from '../objects/MyCircle.js';
import { MySphere } from '../objects/MySphere.js';

export class MyLakeRocks extends CGFobject {
    constructor(scene, radius = 22, count = 30, rockTexture) {
        super(scene);
        this.instances = [];

        for (let i = 0; i < count; i++) {
            // Evenly distribute angles, add a small random offset for naturalness
            const baseAngle = (i / count) * 2 * Math.PI;
            const angle = baseAngle + (Math.random() - 0.5) * (Math.PI / count); // small random offset

            // Randomize the distance from the center (spread between 70% and 100% of the radius)
            const r = (0.7 + 0.5 * Math.random()) * radius;
            const x = Math.cos(angle) * r;
            const z = Math.sin(angle) * r;
            // Randomize scale for each axis to create irregular ellipsoids
            const scaleX = 1.5 + Math.random() * 1.2;
            const scaleY = 1.0 + Math.random() * 1.0;
            const scaleZ = 1.5 + Math.random() * 1.2;
            this.instances.push({ x, z, scaleX, scaleY, scaleZ });
        }

        this.material = rockTexture;
        this.sphere = new MySphere(scene, 10, 6);
    }

    display() {
        this.material.apply();
        for (let rock of this.instances) {
            this.scene.pushMatrix();
            this.scene.translate(rock.x, 0, rock.z);
            this.scene.scale(rock.scaleX, rock.scaleY, rock.scaleZ);
            this.sphere.display();
            this.scene.popMatrix();
        }
    }
}
