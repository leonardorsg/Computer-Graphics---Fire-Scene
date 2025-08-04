import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";

import { MyPanorama } from "./scene components/MyPanorama.js";
import { MyPlane } from "./objects/MyPlane.js";
import { MySphere } from "./objects/MySphere.js";
import { MyBuilding } from "./scene components/MyBuilding.js";
import { MyFireTruck } from "./scene components/MyFireTruck.js";
import { MyGarage } from "./scene components/MyGarage.js";
import { MyFireman } from "./scene components/MyFireman.js";
import { MyForest } from "./scene components/MyForest.js";
import { MyHeli } from "./scene components/MyHeli.js";
import { MyLake } from "./scene components/MyLake.js";
import { MyLakeBorder } from "./scene components/MyLakeBorder.js";
import { MyFire } from "./scene components/MyFire.js";
import { MyWaterDrop } from "./scene components/MyWaterDrop.js";
import { MySmoke } from "./scene components/MySmoke.js";
import { MySidewalk } from "./scene components/MySidewalk.js";
import { MyUnitCubeQuad } from "./objects/MyUnitCubeQuad.js";
import { MyVolcano } from "./scene components/MyVolcano.js";



/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }

  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    this.gl.clearColor(0, 0, 0, 1.0);         
    this.gl.clearDepth(100.0);               
    this.gl.enable(this.gl.DEPTH_TEST); 
    this.gl.enable(this.gl.CULL_FACE);  
    this.gl.enable(this.gl.BLEND);
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);     
    this.gl.depthFunc(this.gl.LEQUAL);       

    this.enableSky = false;                 
    this.displayAxis = false;
    this.scaleFactor = 1;

    this.enableTextures(true);

    // === Inicialização dos objetos da cena ===
    this.axis = new CGFaxis(this);                                           // Eixos 
    this.groundPlane = new MyPlane(this, 30, 0, 10, 0, 10);
    this.testSphere = new MySphere(this, 20, 20, 20);                        // Esfera
    this.skyPanorama = new MyPanorama(this);       // Panorama
    this.building = new MyBuilding(this, 9, 3, 3, "textures/window.jpg", [0.9, 0.9, 0.9]
    );
    this.firetruck = new MyFireTruck(this);
    this.volcano = new MyVolcano(this);

    this.garage = new MyGarage(this, 4, 3, 1.5, [0.9, 0.9, 0.9]);
    this.fireman = new MyFireman(this);
    // Material do chão (relva)
    this.grassTexture = new CGFtexture(this, "textures/grass.jpg");
    this.groundMaterial = new CGFappearance(this);
    this.groundMaterial.setTexture(this.grassTexture);
    this.groundMaterial.setTextureWrap('MIRRORED_REPEAT', 'MIRRORED_REPEAT');
    this.groundMaterial.setAmbient(0.2, 0.4, 0.2, 1.0);
    this.groundMaterial.setDiffuse(0.4, 0.6, 0.4, 1.0);
    this.groundMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
    this.groundMaterial.setShininess(10.0);


    this.trunkMaterial = new CGFappearance(this);
    this.trunkMaterial.setAmbient(0.2, 0.2, 0.2, 1);
    this.trunkMaterial.setDiffuse(0.6, 0.3, 0.1, 1);
    this.trunkMaterial.setSpecular(0.2, 0.2, 0.2, 1);
    this.trunkMaterial.setTexture(new CGFtexture(this, "textures/woodbark.jpg"));
    this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
    this.canopyMaterial1 = new CGFappearance(this);
    this.canopyMaterial1.setTexture(new CGFtexture(this, "textures/canopy1.png"));
    this.canopyMaterial1.setTextureWrap('REPEAT', 'REPEAT');

    this.canopyMaterial2 = new CGFappearance(this);
    this.canopyMaterial2.setTexture(new CGFtexture(this, "textures/canopy2.png"));
    this.canopyMaterial2.setTextureWrap('REPEAT', 'REPEAT');

    this.canopyMaterial3 = new CGFappearance(this);
    this.canopyMaterial3.setTexture(new CGFtexture(this, "textures/canopy3.png"));
    this.canopyMaterial3.setTextureWrap('REPEAT', 'REPEAT');
    
    this.canopyMaterial4 = new CGFappearance(this);
    this.canopyMaterial4.setTexture(new CGFtexture(this, "textures/canopy4.png"));
    this.canopyMaterial4.setTextureWrap('REPEAT', 'REPEAT');

    this.helicopterMaterial = new CGFappearance(this);
    this.helicopterMaterial.setTexture(new CGFtexture(this, "textures/helibody.png"));
    this.helicopterMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.helipartMaterial = new CGFappearance(this);
    this.helipartMaterial.setTexture(new CGFtexture(this, "textures/helipart.png"));
    this.helipartMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.sidewalk = new MySidewalk(this, 110, 5, 1, "textures/sidewalk.jpg"); // Largura e profundidade do passeio
    this.sidewalk2 = new MySidewalk(this, 24, 5, 1, "textures/sidewalk.jpg"); // Largura e profundidade do passeio
    this.sidewalk3 = new MySidewalk(this, 110, 20, 1, "textures/sidewalk.jpg"); // Largura e profundidade do passeio
    this.garagewalk = new MySidewalk(this, 24, 50, 1, "textures/garagewalk.jpg"); // Largura e profundidade do passeio
    this.bush = new MyUnitCubeQuad(this);

  
    const forestX = 30; // X position of the forest in the scene
    const forestZ = -80; // Z position of the forest in the scene
    const forestWidth = 60;
    const forestHeight = 60;
    const forestRows = 10; // Number of rows of trees in the forest
    const forestCols = 20; // Number of columns of trees in the forest
  

    this.forest1 = new MyForest(this, forestRows, forestCols, forestWidth, forestHeight, this.trunkMaterial, [this.canopyMaterial1, this.canopyMaterial2, this.canopyMaterial3, this.canopyMaterial4]); // 5x5 grid in a 100x100 area

    this.heli = new MyHeli(this, this.helicopterMaterial, this.helipartMaterial);

    this.speedFactor = 1; 

    this.buildingSettings = {
      width: 9,
      floors: 3,
      windows: 3,
      color: [230, 230, 230], 
      texture: "textures/window.jpg"
    };
    this.updateBuilding();
    this.forestSettings = {
      rows: 10,
      cols: 20,
      width: 40,
      height: 40,
    };
    
    this.updateForest = () => {
      this.forest1 = new MyForest(
        this,
        this.forestSettings.rows,
        this.forestSettings.cols,
        this.forestSettings.width,
        this.forestSettings.height,
        this.trunkMaterial,
        [this.canopyMaterial1, this.canopyMaterial2, this.canopyMaterial3, this.canopyMaterial4]
      );
    };

  
    

    this.lake = new MyLake(this);
    this.waterDrops = [];  
    this.lastT      = 0;    

    this.smokes = [];
  
    this.lakeBorder = new MyLakeBorder(this, 20, 0.5, 6, 80);

    this.fireShader = new CGFshader(this.gl, "shaders/fire.vert", "shaders/fire.frag");
    this.fireShader.setUniformsValues({time: 0, distortionScale: 0.3, distortionSpeed: 0.4});
    this.fireShader.setUniformsValues({uSampler2 : 1, uSampler3 : 2});
    this.fireTexture = new CGFtexture(this, "textures/fire.png");
    this.fireDistortionTexture = new CGFtexture(this, "textures/fireText2.jpg");
    this.fireDistortionTexture2 = new CGFtexture(this, "textures/fireText1.png");
    this.fires = [];

    // Fire area should match forest area:
    const areaX = forestX;
    const areaZ = forestZ;
    const areaWidth = forestWidth * 2;
    const areaDepth = forestHeight * 2;

    // Fire center should be at the center of the forest:
    // Use the same translation and scaling as the forest itself
    this.fireCenter = [
      forestX + forestWidth / 2,
      forestZ + forestHeight / 2
    ];

    const fireRows = forestRows;
    const fireCols = forestCols ;


    let firePositions = [];

    for (let row = 0; row < fireRows; row++) {
        for (let col = 0; col < fireCols; col++) {
            let fx = areaX + (col + 0.5) * (areaWidth / fireCols);
            let fz = areaZ + (row + 0.5) * (areaDepth / fireRows);

            // add a small random offset for naturalness
            fx += (Math.random() - 0.5) * (areaWidth / fireCols) * 0.7;
            fz += (Math.random() - 0.5) * (areaDepth / fireRows) * 0.7;

            firePositions.push([fx, fz]);
        }
    }

    // Shuffle the positions randomly
    for (let i = firePositions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [firePositions[i], firePositions[j]] = [firePositions[j], firePositions[i]];
    }

    // Now create the fires in random order
    for (let [fx, fz] of firePositions) {
        this.fires.push(new MyFire(this, fx, fz));
    }

    this.fireCenter = [areaX + areaWidth / 2, areaZ + areaDepth / 2];
    this.fireStartTime = Date.now();

    const maxFireRadius = 0.5 * Math.sqrt(areaWidth * areaWidth + areaDepth * areaDepth);


    for (let fire of this.fires) {
        fire.setMaxRadius(maxFireRadius);
    }

    this.updateFires = () => {
        // Clear old fires
        this.fires = [];

        // Use current forest settings
        const forestX = this.forestSettings.x !== undefined ? this.forestSettings.x : 30;
        const forestZ = this.forestSettings.z !== undefined ? this.forestSettings.z : -80;
        const forestWidth = this.forestSettings.width;
        const forestHeight = this.forestSettings.height;
        const forestRows = this.forestSettings.rows;
        const forestCols = this.forestSettings.cols;

        // Calculate fire area to match forest area
        const areaX = forestX;
        const areaZ = forestZ;
        const areaWidth = forestWidth * 2;
        const areaDepth = forestHeight * 2;

        // Center of fire
        this.fireCenter = [
            areaX + areaWidth / 2,
            areaZ + areaDepth / 2
        ];

        // Create fire grid matching forest grid
        let firePositions = [];
        for (let row = 0; row < forestRows; row++) {
            for (let col = 0; col < forestCols; col++) {
                let fx = areaX + (col + 0.5) * (areaWidth / forestCols);
                let fz = areaZ + (row + 0.5) * (areaDepth / forestRows);
                fx += (Math.random() - 0.5) * (areaWidth / forestCols) * 0.7;
                fz += (Math.random() - 0.5) * (areaDepth / forestRows) * 0.7;
                firePositions.push([fx, fz]);
            }
        }

        // Shuffle and create fires
        for (let [fx, fz] of firePositions) {
            this.fires.push(new MyFire(this, fx, fz));
        }

        this.fireStartTime = Date.now();
        const maxFireRadius = 0.5 * Math.sqrt(areaWidth * areaWidth + areaDepth * areaDepth);
        for (let fire of this.fires) {
            fire.setMaxRadius(maxFireRadius);
        }
    };

    // Material da esfera (Terra)
    this.earthMaterial = new CGFappearance(this);
    this.earthMaterial.loadTexture("textures/earth.jpg");
    this.earthMaterial.setTextureWrap('REPEAT', 'REPEAT');
    this.earthMaterial.setAmbient(0.2, 0.2, 0.2, 1);
    this.earthMaterial.setDiffuse(0.8, 0.8, 0.8, 1);
    this.earthMaterial.setSpecular(1.0, 1.0, 1.0, 1);
    this.earthMaterial.setShininess(50.0);


    // Material da esfera panorâmica (céu)
    this.skyMaterial = new CGFappearance(this);
    this.skyMaterial.loadTexture("textures/panorama.jpg");
    this.skyMaterial.setTextureWrap('REPEAT', 'REPEAT');

    // Material Edificio
    this.buildingMaterial = new CGFappearance(this);
    this.buildingMaterial.setAmbient(0.2, 0.2, 0.2, 1.0);
    this.buildingMaterial.setDiffuse(0.9, 0.9, 0.9, 1.0);
    this.buildingMaterial.setSpecular(0.4, 0.4, 0.4, 1.0);
    this.buildingMaterial.setShininess(30.0);

    this.shadowMaterial = new CGFappearance(this);
    this.shadowMaterial.setAmbient(0.0, 0.0, 0.0, 1);
    this.shadowMaterial.setDiffuse(0.0, 0.0, 0.0, 0.4); 
    this.shadowMaterial.setSpecular(0, 0, 0, 1);
    this.shadowMaterial.setShininess(1);

    this.bushMaterial = new CGFappearance(this);
    this.bushMaterial.setAmbient(0.2, 0.2, 0.2, 1);
    this.bushMaterial.setDiffuse(0.4, 0.6, 0.4, 1);
    this.bushMaterial.setSpecular(0.1, 0.1, 0.1, 1);
    this.bushMaterial.setTexture(new CGFtexture(this, "textures/grass2.jpg"));
    this.bushMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.setUpdatePeriod(20); 

    this.fireSound = new Audio("audio/fire.mp3");
    this.fireSound.loop = true;

    this.waterSound = new Audio("audio/water_drop.mp3");

    this.heliSound = new Audio("audio/helicopter.mp3");
    this.heliSound.loop = true;

    this.sirenSound = new Audio("audio/siren.mp3");
    this.sirenSound.loop = true;
    this.sirenSound.volume = 0.5;
    this.sirenActive = false;
    this.heliLeftHeliport = false;

    this.fireSound.volume = 0.3;
    this.waterSound.volume = 0.5;
    this.heliSound.volume = 0.4;

    this.droppedWater = false;
    this.useHeliCam = true;

    this.heliportShader = new CGFshader(this.gl, "shaders/heliport.vert", "shaders/heliport.frag");
    this.heliportShader.setUniformsValues({
      uSampler1: 0,
      uSampler2: 1,
      uBlendFactor: 0.0,
    });
  
    this.heliportTextureH = new CGFtexture(this, "textures/heliporto.png");
    this.heliportTextureUP = new CGFtexture(this, "textures/heliporto_up.png");
    this.heliportTextureDOWN = new CGFtexture(this, "textures/heliporto_down.png");
    
  }

  initLights() {
    const height = 50;
    const radius = 100;
  
    let angle0 = 0;
    this.lights[0].setPosition(radius * Math.cos(angle0), height, radius * Math.sin(angle0), 1);
    this.lights[0].setAmbient(0.1, 0.1, 0.1, 1.0);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0); 
    this.lights[0].setSpecular(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  
    let angle1 = (2 * Math.PI) / 3;
    this.lights[1].setPosition(radius * Math.cos(angle1), height, radius * Math.sin(angle1), 1);
    this.lights[1].setAmbient(0.05, 0.05, 0.1, 1.0);
    this.lights[1].setDiffuse(0.4, 0.4, 0.6, 1.0);
    this.lights[1].setSpecular(0.3, 0.3, 0.5, 1.0);
    this.lights[1].enable();
    this.lights[1].update();
  
    let angle2 = (4 * Math.PI) / 3; 
    this.lights[2].setPosition(radius * Math.cos(angle2), height, radius * Math.sin(angle2), 1);
    this.lights[2].setAmbient(0.05, 0.05, 0.0, 1.0);
    this.lights[2].setDiffuse(0.7, 0.6, 0.4, 1.0); 
    this.lights[2].setSpecular(0.3, 0.3, 0.2, 1.0);
    this.lights[2].enable();
    this.lights[2].update();
  }
  
  
  
  

  initCameras() {
    this.defaultCamera = new CGFcamera(
      1.0,
      0.1,
      1000,
      vec3.fromValues(60, -10, -50),
      vec3.fromValues(0, 0, 0)
    );
  
    this.camera = this.defaultCamera; 
  
    this.useHeliCam = false;
  }
  

  checkKeys() {
    this.heli.targetPitch = 0;
    this.heli.targetRoll = 0;
  
    if (this.gui.isKeyPressed("KeyP")) {
      // Se estiver em repouso no heliporto
      if (!this.heli.isFlying && !this.heli.ascendingFromBase && !this.heli.bucketHasWater && !this.heli.fetchingWater) {
        this.heli.ascendFromHeliport();
      }
      // Se estiver sobre o lago ou com água
      else if ((this.heli.fetchingWater || this.heli.bucketHasWater) && !this.heli.ascendingFromLake) {
        this.heli.ascendFromLake();
      }
    }

        
  
    if (this.gui.isKeyPressed("KeyR")) {
      this.heli.reset();
      return; 
    }
  
    if (this.heli.activated) {
      this.heli.accelerate(0); 
  
      if (this.gui.isKeyPressed("KeyW")) {
        this.heli.accelerate(0.5);
        this.heli.targetPitch = -0.5;
      }
  
      if (this.gui.isKeyPressed("KeyS")) {
        this.heli.accelerate(-0.5);
        this.heli.targetPitch = 0.5;
      }
  
      if (this.gui.isKeyPressed("KeyA")) {
        this.heli.turn(1);
        this.heli.targetRoll = 0.5;
      }
  
      if (this.gui.isKeyPressed("KeyD")) {
        this.heli.turn(-1);
        this.heli.targetRoll = -0.5;
      }
  
      if (this.gui.isKeyPressed("KeyL")) {
        // Verifica se está sobre o lago e balde está vazio
        const lakeX = -40;
        const lakeZ = -40;
        const lakeRadius = 20;
      
        const dx = this.heli.position[0] - lakeX;
        const dz = this.heli.position[2] - lakeZ;
        const distToLake = Math.sqrt(dx * dx + dz * dz);
      
        if (distToLake < lakeRadius && !this.heli.bucketHasWater && !this.heli.fetchingWater) {
          this.heli.descendToLake();
        }
      }
      
    }
    if (this.gui.isKeyPressed("KeyO") && this.heli.bucketHasWater) {
      const heliX = this.heli.position[0] - 30;
      const heliZ = this.heli.position[2] - 20;
      const firesBelow = this.fires.filter(fire =>
        fire.isUnder(heliX, heliZ, 25)
      );
          
      if (firesBelow.length > 0) {
        for (let fire of firesBelow) {
          fire.extinguish();
          this.smokes.push(new MySmoke(this, fire.x + 30, fire.z + 20));
        }
    
        const n = 80;
        for (let i = 0; i < n; i++) {
          const offX = (Math.random() - 0.5) * 3;
          const offZ = (Math.random() - 0.5) * 3;
          this.waterDrops.push(
            new MyWaterDrop(
              this,
              this.heli.position[0] + offX,
              this.heli.position[1] - 5,
              this.heli.position[2] + offZ
            )
          );
        }
    
        this.droppedWater = true;
        this.heli.bucketHasWater = false;
      }
    }
    
    if (this.gui.isKeyPressed("KeyC") && !this.switchingCamera) {
      this.useHeliCam = !this.useHeliCam;
      this.switchingCamera = true;
    }
    if (!this.gui.isKeyPressed("KeyC")) {
      this.switchingCamera = false;
    }
    
    
  }
  
  

  
  
  updateBuilding() {
    const s = this.buildingSettings;
    const color = [s.color[0]/255, s.color[1]/255, s.color[2]/255];
  
    this.building = new MyBuilding(
      this,
      s.width,
      s.floors,
      s.windows,
      s.texture,
      color
    );
  }
  

  update(t) {
    this.checkKeys();
    this.volcano.update(t);

    this.fireShader.setUniformsValues({ time : t / 100 % 100 });
    this.skyPanorama.update(t);

    const fireElapsed = (Date.now() - this.fireStartTime) / 1000;
    const spreadSpeed = 1;
    let anyNewFireActivated = false;

    for (let fire of this.fires) {
        if (!fire.active) {
        const dx = fire.x - this.fireCenter[0];
        const dz = fire.z - this.fireCenter[1];
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist <= fireElapsed * spreadSpeed && (t % 100 == 0)) {
            fire.activate(Date.now());
            anyNewFireActivated = true;
        }
        }
    }

    // === Lógica da sirene ===
    if (anyNewFireActivated && !this.sirenActive && !this.heliLeftHeliport) {
        this.sirenSound.currentTime = 0;
        this.sirenSound.play();
        this.sirenActive = true;
    }

    if (this.heli.isFlying && this.heli.position[1] > 12 && this.sirenActive) {
        this.sirenSound.pause();
        this.sirenSound.currentTime = 0;
        this.sirenActive = false;
        this.heliLeftHeliport = true;
    }



    this.lake.update(t);

    this.forest1.update(t, this.fires);
    const dt = this.lastT ? t - this.lastT : 0;
    this.lastT = t;
  
    if (this.heli != null) {
      this.heli.update(dt); 
    }
    if (this.heli.isFlying && this.heli.activated && this.heliSound.paused) {
      this.heliSound.play();
    } else if (!this.heli.isFlying && !this.heliSound.paused) {
        this.heliSound.pause();
        this.heliSound.currentTime = 0;
    }
  
    if (this.droppedWater && this.waterDrops.length > 0) {
      this.waterSound.currentTime = 0;
      this.waterSound.play();
    
      setTimeout(() => {
        this.waterSound.pause();
        this.waterSound.currentTime = 0;
      }, 2000);
    
      this.droppedWater = false;
    }
    
  
    for (let i = this.waterDrops.length - 1; i >= 0; i--) {
      this.waterDrops[i].update(dt);
      if (this.waterDrops[i].isDead()) this.waterDrops.splice(i, 1);
    }

    for (let i = this.smokes.length - 1; i >= 0; i--) {
      this.smokes[i].update(dt);
      if (this.smokes[i].isDead()) this.smokes.splice(i, 1);
    }

    //for (let cloud of this.clouds) cloud.update(t);

    const activeFires = this.fires.some(f => f.active);
    if (activeFires && this.fireSound.paused) {
        this.fireSound.play();
    } else if (!activeFires && !this.fireSound.paused) {
        this.fireSound.pause();
        this.fireSound.currentTime = 0;
    }
    if (this.useHeliCam) {
      this.updateHeliCamera();
    } else {
      this.camera = this.defaultCamera;
    }

    // Atualiza o estado do heliporto
    if (this.heli.returningToBase) {
      this.building.heliportState = "DOWN";
    }
    else if (
      this.heli.isFlying &&
      this.heli.activated &&
      this.isOverHeliport(this.heli.position) &&
      this.heli.position[1] > this.heli.basePosition[1] + 0.5 // levantar voo
    ) {
      this.building.heliportState = "UP";
    }
    else if (
      !this.heli.returningToBase &&
      this.isOverHeliport(this.heli.position) &&
      this.heli.position[1] <= this.heli.basePosition[1] + 0.5
    ) {
      this.building.heliportState = "H";
    }
    else {
      this.building.heliportState = "H";
    }

      
    // Atualiza a animação das luzes do heliporto consoante o estado
    if (this.building.heliportState !== "H") {
        this.building.heliportLightsPhase += 0.2;
    } else {
        this.building.heliportLightsPhase = 0;
    }
  
    this.building.updateHeliportBlink(t);

  // === Limitar o zoom out da câmara ===
  if (!this.useHeliCam && this.camera && this.camera.position) {
    const camPos = this.camera.position;
    const center = vec3.fromValues(0, 0, 0);  
    const dist = vec3.distance(camPos, center);
    const maxDist = 190;

    if (dist > maxDist) {
      const dir = vec3.create();
      vec3.subtract(dir, camPos, center); 
      vec3.normalize(dir, dir);
      vec3.scale(dir, dir, maxDist);     

      this.camera.position[0] = dir[0];
      this.camera.position[1] = dir[1];
      this.camera.position[2] = dir[2];
    }
  }

    
  }

  updateHeliCamera() {
    const pos = this.heli.position;
    const rot = this.heli.rotation;
  
    const camOffset = 10;
    const camHeight = 4;
  
    const camX = pos[0] - camOffset * Math.sin(rot);
    const camY = pos[1] + camHeight;
    const camZ = pos[2] - camOffset * Math.cos(rot);
  
    const targetX = pos[0] + Math.sin(rot);
    const targetY = pos[1] + 2;
    const targetZ = pos[2] + Math.cos(rot);
  
    this.camera = new CGFcamera(
      1.0,
      0.1,
      1000,
      vec3.fromValues(camX, camY, camZ),
      vec3.fromValues(targetX, targetY, targetZ)
    );
  }
  

  isOverHeliport(pos) {
    const [hx, , hz] = pos;
    const [bx, , bz] = this.heli.basePosition;
  
    const radius = 3;
  
    const dx = hx - bx;
    const dz = hz - bz;
  
    return dx * dx + dz * dz < radius * radius;
  }
  
  isOverLake(pos) {
    const lakeCenter = [-40, -40];
    const lakeRadius = 20;
  
    const dx = pos[0] - lakeCenter[0];
    const dz = pos[2] - lakeCenter[1];
  
    return dx * dx + dz * dz < lakeRadius * lakeRadius;
  }
  
  
  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  display() {
    
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    if (this.displayAxis) this.axis.display();

    // === Chão (relva) ===
    this.pushMatrix();
    this.groundMaterial.apply();
    this.translate(0, -20, 0);
    this.scale(500, 500, 500);
    this.rotate(-Math.PI / 2.0, 1, 0, 0);
    this.groundPlane.display();
    this.popMatrix();

    // === Céu panorâmico ===
    this.pushMatrix();
    this.skyPanorama.display();
    this.popMatrix();

    // === Edifício ===
    this.pushMatrix();
    this.translate(-150, -20, 0);
    this.scale(10, 10, 5);
    this.rotate(Math.PI, 0, 180, 0); 
    this.building.display();
    this.popMatrix();

    // === Calçada ===
    this.pushMatrix();
    this.translate(-20, -19.95, 16.5); // adjust to match your hospital base
    this.sidewalk.display();
    this.popMatrix();

    this.pushMatrix();
    this.translate(-20, -19.95, 35); // adjust to match your hospital base
    this.sidewalk.display();
    this.popMatrix();

    this.pushMatrix();
    this.rotate(Math.PI / 2, 0, 1, 0); // Rotate to align with the sidewalk
    this.translate(-26, -19.95, 35); // adjust to match your hospital base
    this.sidewalk2.display();
    this.popMatrix();

    this.pushMatrix();
    this.rotate(Math.PI / 2, 0, 1, 0); // Rotate to align with the sidewalk
    this.translate(-26, -19.95, -75); // adjust to match your hospital base
    this.sidewalk2.display();
    this.popMatrix();

    this.pushMatrix();
    this.rotate(Math.PI / 2, 0, 1, 0); // Rotate to align with the sidewalk
    this.translate(20, -19.95, 0); // adjust to match your hospital base
    this.sidewalk3.display();
    this.popMatrix();


    // === Caminhão de bombeiros ===
    this.pushMatrix();
    this.translate(-50, -20, 2); 
    this.scale(8, 8, 8);        
    this.rotate(Math.PI / 6, 0, 1, 0); 
    this.firetruck.display();
    this.popMatrix();

    // === Garagem ===
    this.pushMatrix();
    this.translate(-55, -20, 25);  
    this.scale(10, 7, 10);        
    this.rotate(Math.PI, 0, 1, 0); 
    this.garage.display();
    this.popMatrix();

    this.pushMatrix();
    this.translate(-55, -19.95, -10); // adjust to match your hospital base
    this.garagewalk.display();
    this.popMatrix();

    // === Bombeiro ===
    this.pushMatrix();
    this.translate(-35, -17, 9); 
    this.rotate(Math.PI, 0, 1, 0);
    this.fireman.display();
    this.popMatrix();

    this.pushMatrix();
    this.translate(-6, -17, 13); 
    this.rotate(Math.PI, 0, 1, 0);
    this.fireman.display();
    this.popMatrix();

    
    // === Floresta ===
    this.pushMatrix();
    this.translate(60, -19, -50);
    this.scale(2, 6, 2);
    this.forest1.display();
    this.popMatrix();

    
    // === Fogo sobre a floresta ===
    this.fireShader.setUniformsValues({usampler: 0, uSampler2: 1});

    this.setActiveShader(this.fireShader);
    this.fireTexture.bind(0);
    this.fireDistortionTexture.bind(1);
    this.fireDistortionTexture2.bind(2);
    for (let fire of this.fires) {

      this.pushMatrix();
      
      this.translate(30,0, 20);
      fire.display();
      this.popMatrix();
    }
    this.setActiveShader(this.defaultShader);

    //Shadows
    this.pushMatrix();
    this.shadowMaterial.apply();
    this.translate(-50, -19.9, 2);
    this.scale(6, 1, 6);
    this.rotate(-Math.PI / 2, 1, 0, 0);
    this.groundPlane.display();
    this.popMatrix();

    //Shadows
    this.pushMatrix();
    this.shadowMaterial.apply();
    this.translate(-50, -19.9, 2);
    this.scale(6, 1, 6);
    this.rotate(-Math.PI / 2, 1, 0, 0);
    this.groundPlane.display();
    this.popMatrix();

    this.pushMatrix();
    this.heli.display();
    this.popMatrix();
    
    // Keyboard controls (example)
    if(this.gui.isKeyPressed("KeyW")) {
      this.heli.control('forward', 1);
    }


    // === Lago ===
    this.pushMatrix();
    this.translate(-40, -19.9, -40);
    this.lake.display();
    this.popMatrix();    
    
    // === Margem do lago ===
    this.pushMatrix();
    this.translate(-40, -20, -40); 
    this.lakeBorder.display();
    this.popMatrix();

    // === Arbustos ===
    this.pushMatrix();
    this.bushMaterial.apply();
    this.translate(-20, -19.95, 38); 
    this.scale(115,10,2)
    this.bush.display();
    this.popMatrix();

    this.pushMatrix();
    this.bushMaterial.apply();
    this.rotate(Math.PI / 2, 0, 1, 0); // Rotate to align with the sidewalk
    this.translate(18.5, -19.95, 38);
    this.scale(115,10,2)
    this.bush.display();
    this.popMatrix();

    this.pushMatrix();
    this.bushMaterial.apply();
    this.rotate(Math.PI / 2, 0, 1, 0); // Rotate to align with the sidewalk
    this.translate(18.5, -19.95, -78);
    this.scale(115,10,2)
    this.bush.display();
    this.popMatrix();

    this.pushMatrix();
    this.bushMaterial.apply();
    this.translate(-45, -19.95, -75); 
    this.scale(68,10,2)
    this.bush.display();
    this.popMatrix();

    this.pushMatrix();
    this.bushMaterial.apply();
    this.translate(23, -19.95, -75); 
    this.scale(30,10,2)
    this.bush.display();
    this.popMatrix();

    for (let drop of this.waterDrops) drop.display();
    for (let smoke of this.smokes) smoke.display();
    //for (let cloud of this.clouds) cloud.display();
    this.pushMatrix();
    this.volcano.display();
    this.popMatrix();
    
  }
}

