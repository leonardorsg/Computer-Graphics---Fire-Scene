import { CGFinterface, dat } from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        super.init(application);
        this.gui = new dat.GUI({ width: 320 });
    
        // === Parâmetros do Helicóptero ===
        this.gui.add(this.scene, 'speedFactor', 0.1, 3).step(0.1).name("Velocidade helicóptero");
    
        // === Parâmetros do Edifício ===
        const edificioFolder = this.gui.addFolder("Edifício dos Bombeiros");
        edificioFolder.add(this.scene.buildingSettings, 'width', 6, 20).step(1).name("Largura").onChange(() => this.scene.updateBuilding());
        edificioFolder.add(this.scene.buildingSettings, 'floors', 1, 10, 1).name("Nº de andares").onChange(() => this.scene.updateBuilding());
        edificioFolder.add(this.scene.buildingSettings, 'windows', 1, 10, 1).name("Janelas/andar").onChange(() => this.scene.updateBuilding());
        edificioFolder.addColor(this.scene.buildingSettings, 'color').name("Cor").onChange(() => this.scene.updateBuilding());
        edificioFolder.add(this.scene.buildingSettings, 'texture', {
            "Janela 1": "textures/window.jpg",
            "Janela 2": "textures/window2.jpg"
        }).name("Textura").onChange(() => this.scene.updateBuilding());
    
        // === Parâmetros da Floresta ===
        const florestaFolder = this.gui.addFolder("Floresta");
        florestaFolder.add(this.scene.forestSettings, 'rows', 1, 50, 1).name("Linhas de árvores");
        florestaFolder.add(this.scene.forestSettings, 'cols', 1, 50, 1).name("Colunas de árvores");
        florestaFolder.add(this.scene.forestSettings, 'width', 10, 200, 1).name("Largura da área");
        florestaFolder.add(this.scene.forestSettings, 'height', 10, 200, 1).name("Altura da área");
    
        florestaFolder.add({ atualizar: () => {
            this.scene.updateForest();
            this.scene.updateFires(); // <-- garante que o fogo acompanha a floresta
        } }, 'atualizar').name("🔁 Atualizar Floresta");
            
        // === Teclas ===
        this.initKeys();
    
        return true;
    }
    

    initKeys() {
        // create reference from the scene to the GUI
        this.scene.gui = this;

        // disable the processKeyboard function
        this.processKeyboard = function () { };

        // create a named array to store which keys are being pressed
        this.activeKeys = {};
    }
    processKeyDown(event) {
        // called when a key is pressed down
        // mark it as active in the array
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        // called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        // returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }

}