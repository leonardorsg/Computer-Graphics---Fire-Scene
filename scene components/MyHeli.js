import { CGFobject } from "../../lib/CGF.js";
import { MyHeliBody } from "./MyHeliBody.js";
import { MyRotor } from "./MyRotor.js";
import { MyLandingGear } from "./MyLandingGear.js";
import { MyBucket } from "./MyBucket.js";
import { MyBackMotor } from "./MyBackMotor.js";

export class MyHeli extends CGFobject {
    constructor(scene, helicopterMaterial, helipartMaterial) {
        super(scene);
        this.helicopterMaterial = helicopterMaterial;

        //Components
        this.body = new MyHeliBody(scene, helicopterMaterial, helipartMaterial);
        this.mainRotor = new MyRotor(scene, 3);
        this.tailRotor = new MyRotor(scene, 3);
        this.landingGear = new MyLandingGear(scene);
        this.backMotor = new MyBackMotor(scene);
        this.bucket = new MyBucket(scene);

        //Animation parameters
        this.rotorSpeed = 0;
        this.bladeAngle = 0;
        this.position = [0, this.altitude, 20];
        this.rotation = 0;

        //Physics
        this.speed = 0;
        this.maxSpeed = 10;
        this.altitude = 21;
        this.bucketDeployd = false;

        this.isFlying = false; // estado inicial: pousado
        this.activated = false; 

        this.targetPitch = 0;
        this.targetRoll = 0;
        this.currentPitch = 0;
        this.currentRoll = 0;
        this.inclineSpeed = 0.02;

        this.returningToBase = false;
        const buildingHeight = 22.5; 
        const heliportTop = buildingHeight + 0.18;
        this.basePosition = [0, heliportTop, 22]; 
        this.position = [...this.basePosition]; 
        this.altitude = heliportTop;
        this.bucketAngle = 0;
        this.bucketRetracting = false;
        this.bucketDeploying = false;
        
        this.bucketHasWater = false;
        this.fetchingWater = false;
        this.fetchingTimer = 0;

        this.recentlyFilled = false;

        this.descendingToLake = false;
        this.lakeTargetAltitude = -19; 
        
        this.ascendingFromBase = false;
        this.cruiseAltitude = 30; 
        
        this.ascendingFromLake = false;

        this.pendingBucketDeploy = false;
        this.bucketVisible = false;

    }
    ascendFromHeliport() {
        if (!this.isFlying && !this.ascendingFromBase) {
            this.ascendingFromBase = true;
            this.rotorSpeed = 0.05;
            this.pendingBucketDeploy = true; 
        }
    }
    
    ascendFromLake() {
        if (!this.ascendingFromLake && (this.fetchingWater || this.bucketHasWater)) {
            this.ascendingFromLake = true;
            this.rotorSpeed = Math.max(this.rotorSpeed, 0.05);
            this.activated = false;
            this.isFlying = false;
            this.speed = 0;
        }
    }
    
    update(elapsedTime) {

        const lakeX = -40;
        const lakeZ = -40;
        const lakeRadius = 20;

        const dxLake = this.position[0] - lakeX;
        const dzLake = this.position[2] - lakeZ;
        const distToLake = Math.sqrt(dxLake * dxLake + dzLake * dzLake);

       /* // 1. Se está dentro do lago e balde vazio
        if (distToLake < lakeRadius && !this.bucketHasWater && !this.fetchingWater) {
            this.fetchingWater = true;
            this.bucketDeployed = true;
            this.fetchingTimer = 0;
        }  */      

        if (distToLake < lakeRadius && !this.bucketHasWater && this.position[1] < 5 && !this.fetchingWater) {
            this.fetchingWater = true;
            this.fetchingTimer = 0;
            this.bucketDeployed = true;
        }

        // 2. Durante recolha de água
        if (this.fetchingWater) {
            this.fetchingTimer += elapsedTime;
            if (this.fetchingTimer > 1500) {
                this.bucketHasWater = true;
                this.bucketDeployed = false;
                this.fetchingWater = false;
                this.fetchingTimer = 0;
            }
        }
        

        if (this.returningToBase) {
            this.isFlying = true;
            this.activated = true;
    
            const [startX, startY, startZ] = this.position;
            const [midX, midY, midZ] = this.returnArcPeak;
            const [endX, endY, endZ] = this.basePosition;
    
            this.returnProgress += 0.005 * this.scene.speedFactor;
            const t = Math.min(this.returnProgress, 1);
    
            this.position[0] = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * midX + t * t * endX;
            this.position[1] = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * midY + t * t * endY;
            this.position[2] = (1 - t) * (1 - t) * startZ + 2 * (1 - t) * t * midZ + t * t * endZ;
    
            const dx = endX - this.position[0];
            const dz = endZ - this.position[2];
            const desiredRotation = Math.atan2(dx, dz);
            const rotDiff = desiredRotation - this.rotation;
            this.rotation += rotDiff * 0.05;
    
            this.currentPitch += (0 - this.currentPitch) * this.inclineSpeed;
            this.currentRoll += (0 - this.currentRoll) * this.inclineSpeed;
    
            this.rotorSpeed = Math.max(this.rotorSpeed - 0.001, 0);
            this.bladeAngle += this.rotorSpeed;
    
            if (t >= 1) {
                this.returningToBase = false;
                this.isFlying = false;
                this.activated = false;
                this.speed = 0;
                this.altitude = endY;
                this.position = [...this.basePosition];
                this.rotation = 0;
                this.rotorSpeed = 0;
                this.currentPitch = 0;
                this.currentRoll = 0;
                this.scene.building.heliportState = "H";
            }
    
            return;
        }
        if (this.ascendingFromLake) {
            const ascendSpeed = 0.5 * this.scene.speedFactor;
            this.rotorSpeed = Math.min(this.rotorSpeed + 0.002, 0.2);
            this.bladeAngle += this.rotorSpeed;
        
            if (this.altitude < this.cruiseAltitude) {
                this.altitude += ascendSpeed;
            } else {
                this.altitude = this.cruiseAltitude;
                this.ascendingFromLake = false;
                this.isFlying = true;
                this.activated = true;
                this.speed = 0;
                this.targetPitch = 0;
                this.targetRoll = 0;
            }
        }
        
        if (this.ascendingFromBase) {
            this.rotorSpeed = Math.min(this.rotorSpeed + 0.002, 0.2);
            this.bladeAngle += this.rotorSpeed;
        
            const ascendSpeed = 0.5 * this.scene.speedFactor;
            if (this.altitude < this.cruiseAltitude) {
                this.altitude += ascendSpeed;
            } else {
                this.altitude = this.cruiseAltitude;
                this.ascendingFromBase = false;
                this.isFlying = true;
                this.activated = true;
        
                this.bucketVisible = true;
        
                if (this.pendingBucketDeploy) {
                    this.bucketDeploying = true;
                    this.bucketAngle = 0;
                    this.pendingBucketDeploy = false;
                }
            }
        }
        
        
        
        if (this.descendingToLake) {
            const descentSpeed = 0.4 * this.scene.speedFactor;
            if (this.altitude > this.lakeTargetAltitude) {
                this.altitude -= descentSpeed;
            } else {
                this.altitude = this.lakeTargetAltitude;
                this.descendingToLake = false;
                this.fetchingWater = true;
                this.fetchingTimer = 0;
                this.bucketDeployed = true;
            }
        }
        
        // Movimento normal
        if (this.isFlying) {
            const yaw = this.rotation;
            const pitch = this.currentPitch;
            const roll = this.currentRoll;
    
            const thrust = this.speed;
    
            const dx = thrust * (Math.sin(yaw) * Math.cos(pitch) + Math.sin(yaw + Math.PI / 2) * Math.sin(roll));
            const dz = thrust * (Math.cos(yaw) * Math.cos(pitch) + Math.cos(yaw + Math.PI / 2) * Math.sin(roll));
            const dy = -thrust * Math.sin(pitch);
    
            this.position[0] += dx;
            this.position[1] += dy;
            this.position[2] += dz;
    
            this.position[1] = Math.max(this.position[1], 10);
        }
    
        if (!this.fetchingWater) {
            this.position[1] = this.altitude + Math.sin(this.bladeAngle * 5) * 0.1;
        } else {
            this.position[1] = this.altitude;
        }
    
        if (this.bucketDeployed) {
            this.bucketAngle = Math.sin(elapsedTime * 0.005) * 0.1;
        }
    
        if (this.bucketRetracting) {
            this.bucketAngle -= 0.02;
            if (this.bucketAngle <= 0) {
                this.bucketAngle = 0;
                this.bucketRetracting = false;
                this.bucketDeployed = false;
            }
        }
    
        if (this.bucketDeploying) {
            this.bucketAngle += 0.02;
            this.bucketOffsetY -= 0.05; 
        
            if (this.bucketAngle >= 0.4) {
                this.bucketAngle = 0.4;
            }
        
            if (this.bucketOffsetY <= -3) { 
                this.bucketOffsetY = -3;
                this.bucketDeploying = false;
                this.bucketDeployed = true;
            }
        }
        
    
        this.bucket.updateWater(elapsedTime);
    
        if (this.isFlying) {
            this.rotorSpeed = Math.min(this.rotorSpeed + 0.001, 0.2);
            this.bladeAngle += this.rotorSpeed;
        }
    
        if (this.returningToBase && this.altitude <= 10) {
            this.isFlying = false;
            this.rotorSpeed = 0;
        }
    
        this.currentPitch += (this.targetPitch - this.currentPitch) * this.inclineSpeed;
        this.currentRoll += (this.targetRoll - this.currentRoll) * this.inclineSpeed;
    }
    
    descendToLake() {
        this.descendingToLake = true;
        this.isFlying = true;
        this.activated = true;
    }
    
        
    
    display() {
        const DEGREE_TO_RAD = Math.PI / 180;
    
        this.scene.pushMatrix();
        this.scene.translate(...this.position);
        this.scene.rotate(this.rotation, 0, 1, 0);     
        this.scene.rotate(this.currentPitch, 1, 0, 0);
        this.scene.rotate(this.currentRoll, 0, 0, 1); 
        this.scene.scale(1.5, 1.5, 1.5);
        // Body
        this.scene.pushMatrix();
        this.body.display();
        this.scene.popMatrix();
    
        // Back Motor
        this.scene.pushMatrix();
        this.scene.translate(0, 1.5, -4.8);
        this.backMotor.display();
        this.scene.popMatrix();
    
        // Main Rotor
        this.scene.pushMatrix();
        this.scene.scale(3, 0.2, 5); 
        this.scene.translate(0, 15, 0.2);
        this.scene.rotate(90 * DEGREE_TO_RAD, 1, 0, 0);
        this.mainRotor.update(this.bladeAngle * 2);
        this.mainRotor.display();
        this.scene.popMatrix();
    
        // Tail Rotor
        this.scene.pushMatrix();
        this.scene.scale(0.5, 0.5, 0.5);
        this.scene.translate(-2, 3, -9.6);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.tailRotor.update(this.bladeAngle * 2);
        this.tailRotor.display();
        this.scene.popMatrix();
    
        // Landing Gear
        this.scene.pushMatrix();
        this.scene.translate(0, -0.3, 1.3);
        this.landingGear.display();
        this.scene.popMatrix();
    
        // Bucket 
        if (this.bucketVisible) {
            this.scene.pushMatrix();
            this.scene.rotate(this.bucketAngle, 1, 0, 0);
            this.scene.scale(0.5, 0.5, 0.5);
            this.scene.translate(0, -3, 1);
            this.bucket.setFull(this.bucketHasWater);
            this.bucket.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix(); 
    }
    

    control(direction, value) {
        if (!this.activated && direction !== 'ascend') return;
    
        switch(direction) {
            case 'turn':
                this.rotation += value * 0.08;
                break;
            case 'ascend':
                this.activated = true;
                this.isFlying = true;
                this.altitude += value * 0.5;
                break;
        }
    }
    
    accelerate(v) {
        this.speed = v * this.scene.speedFactor;
    }
      
      turn(v) {
        this.rotation += v * 0.05 * this.scene.speedFactor;
    }
      
    reset() {
        this.returningToBase = true;
        this.scene.building.heliportState = "DOWN";
        this.targetPitch = 0;
        this.targetRoll = 0;
        this.currentPitch = 0;
        this.currentRoll = 0;
    
        const [targetX, targetY, targetZ] = this.basePosition;
        this.returnArcPeak = [
            (this.position[0] + targetX) / 2,
            targetY + 10, 
            (this.position[2] + targetZ) / 2
        ];
    
        this.returnProgress = 0;
    
        this.bucketVisible = false;
        this.bucketOffsetY = -1.5;
        this.bucketAngle = 0;
    }
    
    
    
    
}

