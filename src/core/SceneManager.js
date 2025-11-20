export class SceneManager {
    constructor(engine) {
        this.engine = engine;
        this.scenes = new Map();
        this.currentScene = null;
        this.currentSceneId = null;
    }

    registerScene(id, sceneClass) {
        this.scenes.set(id, sceneClass);
    }

    async switchScene(id) {
        if (!this.scenes.has(id)) {
            console.warn(`Scene ${id} not found`);
            return;
        }

        if (this.currentScene) {
            this.currentScene.destroy();
            this.currentScene.isActive = false;
        }

        const SceneClass = this.scenes.get(id);
        this.currentScene = new SceneClass(this.engine);
        await this.currentScene.init();
        this.currentScene.isActive = true;
        this.currentSceneId = id;

        if (this.engine.effectManager) {
            this.engine.effectManager.updateScene();
        }

        console.log(`Switched to scene: ${id}`);
    }

    update(time, dt) {
        if (this.currentScene && this.currentScene.isActive) {
            // Pass audio data to scene
            const audioData = {
                low: this.engine.audioManager.getLow(),
                mid: this.engine.audioManager.getMid(),
                high: this.engine.audioManager.getHigh(),
                average: this.engine.audioManager.getAverageFrequency()
            };
            this.currentScene.update(time, dt, audioData);
        }
    }

    resize(width, height) {
        if (this.currentScene) {
            this.currentScene.resize(width, height);
        }
    }
}
