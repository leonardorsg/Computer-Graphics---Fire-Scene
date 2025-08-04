# 🚒 Final Project - Computer Graphics 2024/2025

## 🔥 Interactive Simulation of Forest Firefighting

This project recreates an interactive 3D scene simulating realistic wildfire scenarios. The user controls a firefighting helicopter based at a fire station building, capable of detecting fires, refilling a water bucket from a lake, and extinguishing active fires. The project was developed using WebCGF (WebGL + JavaScript) and includes advanced elements such as shaders, procedural animation, real-time interaction, audio effects, and state-based logic.

---

## 🧱 Scene Components & Features

### 🌋 Volcano

* Triggers the initial fire in the forest.
* Designed with a custom mesh and lava texture.
* Emits smoke and glowing lava particles.
* Includes sound effects for realism.
* Integrated into the scene as a dramatic starting point.

### 🌌 Sky-Sphere

* Inverted sphere with a panoramic (equirectangular) texture.
* Always centered on the camera, simulating an infinite sky.

### 🌿 Terrain

* Textured plane using `grass.jpg`.
* Burned regions become gradually darker after fire with **transparent blend overlays**.
* Texture is preserved while lighting is dimmed for realism.

![Terrain](screenshots/cg-t07g01-project-1.png)

### 🧱 Fire Station Building

* Composed of 3 modules (2 sides + center), with customizable floors.
* Central module includes one extra floor.
* Main door and “BOMBEIROS” label above.
* Rooftop heliport with animated textures:

  * “H” (neutral), “UP” (takeoff), “DOWN” (landing).
  * Pulsating lights at each corner using sinusoidal emissive material.

  ![Building](screenshots/cg-t07g01-project-2.png)

### 🚁 Helicopter (MyHeli)

![Helicopter](screenshots/cg-t07g01-project-4.png)

* Fully controllable by the user (flight, turning, vertical movement).
* Includes:

  * Animated main and tail rotor
  * Hanging water bucket
  * Tilting behavior on acceleration and braking
* Key behaviors:

  * `P`: Take off to cruising altitude
  * `L`: Descend to lake for refill or land on heliport
  * `O`: Drop water when flying over fires
  * `W/S/A/D`: Directional motion and turning
  * `R`: Reset to initial heliport position

  ![Helicopter](screenshots/cg-t07g01-project-5.png)

### 🌳 Procedural Forest

* Randomly generated trees with unique parameters:

  * Trunk height, tilt, canopy pyramids, RGB colors
* Each tree has a fire state:

  * Can ignite if near an active fire
  * After \~20s exposure, marked as `burned`
  * Burned trees change trunk appearance and darken ground below

  ![Forest](screenshots/cg-t07g01-project-3.png)

### 🔥 Fire System (MyFire)

* Generated in a grid inside the forest area
* Each fire consists of several waving flame triangles
* Uses GLSL shaders:

  * Vertex shader: vertex oscillation with distortion
  * Fragment shader: fire texture composition 
* Expands radially over time
* Fires once extinguished are **never reignited**

![Fire](screenshots/cg-t07g01-project-7.png)

### 💧 Firefighting Logic

* Helicopter can refill the bucket at the lake when descending with `L`
* Drops water with `O` to extinguish nearby fires
* Water affects all fires in a defined radius
* Successful drops trigger ascending smoke (`MySmoke`)
* Bucket becomes empty after use and must be refilled

### 🌊 Lake

* Textured flat surface
* Refills bucket during vertical descent
* Water drops animated when fire is targeted

![Lake](screenshots/cg-t07g01-project-6.png)

### ☁️ Clouds (MyCloud)

* Volumetric clouds move slowly across the sky
* Generated at random coordinates each time

![Lake](screenshots/cg-t07g01-project-8.png)

### 🎧 Audio Effects

* 🔊 Dynamic sounds integrated:

  * `volcano.mp3`: ambient volcano eruption sound
  * `fire.mp3`: while any fire is active
  * `water_drop.mp3`: when water is dropped
  * `helicopter.mp3`: only during flight
  * `siren.mp3`: triggered once when fire starts
* Siren only plays once per fire and completes playback even if the helicopter has already taken off

### 📷 Cameras

* Toggle between:

  * **Free camera** (`defaultCamera`)
  * **Helicopter camera** (`useHeliCam`) with trailing third-person view
* Toggle via `C`

---

## ⌨️ Keyboard Controls

| Key | Action                          |
| --- | ------------------------------- |
| `W` | Move forward                    |
| `S` | Move backward                   |
| `A` | Turn left                       |
| `D` | Turn right                      |
| `P` | Ascend (takeoff or exit lake)   |
| `L` | Descend (land or refill bucket) |
| `O` | Drop water to extinguish fires  |
| `R` | Reset position at heliport      |
| `C` | Toggle camera view              |

---

## 📂 Project File Structure

```
project/
│
├── scene components/
│   ├── MyBuilding.js
│   ├── MyHeli.js
│   ├── MyFire.js
│   ├── MyForest.js
│   ├── MyTree.js
│   ├── MyPanorama.js
│   ├── MyLake.js
│   ├── MyLakeBorder.js
│   ├── MySmoke.js
│   ├── MyWaterDrop.js
│   ├── MyCloud.js
│   └── MyFireman.js
│
├── objects/
│   ├── MyPlane.js
│   ├── MySphere.js
│
├── shaders/
│   ├── fire.vert
│   └── fire.frag
│
├── textures/
│   ├── panorama.jpg
│   ├── grass.jpg
│   ├── fire.png
│   ├── helibody.png
│   ├── helipart.png
│   ├── heliporto.png
│   ├── heliporto_up.png
│   ├── heliporto_down.png
│   ├── canopyX.png
│   └── woodbark.jpg
│
├── audio/
│   ├── fire.mp3
│   ├── water_drop.mp3
│   ├── helicopter.mp3
│   └── siren.mp3
```

---

## 🧪 Execution & Testing

1. Launch project with a Live Server or WebGL-compatible local server.
2. Ensure `textures/`, `audio/`, and `shaders/` folders are correctly linked.
3. Open `index.html` and interact with the scene using keyboard inputs.
4. Observe helicopter animations, fire propagation/extinction, sound effects, and environment feedback.

---

## 🎥 Demonstration Video

A 1-minute video will be submitted showing:

* Helicopter animations and movement
* Realistic fire and shader effects
* Water interaction and fire suppression
* Dynamic sound and lighting behavior

---

## 👨‍💻 Authors

Ana Carolina Coutinho - UP202108685
Leonardo Garcia - UP202200041  

Computer Graphics (L.EIC)  
Bachelor’s in Informatics and Computing Engineering  
Faculty of Engineering, University of Porto (FEUP)  
Class: T07 · Group: G01  
Academic Year: 2024/2025
