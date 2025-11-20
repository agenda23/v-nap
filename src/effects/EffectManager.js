import * as THREE from 'three';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, GlitchEffect, ChromaticAberrationEffect } from 'postprocessing';

export class EffectManager {
    constructor(engine) {
        this.engine = engine;
        this.composer = null;
        this.effects = {};
    }

    setup() {
        this.composer = new EffectComposer(this.engine.renderer);

        const renderPass = new RenderPass(this.engine.sceneManager.currentScene.scene, this.engine.sceneManager.currentScene.camera);
        this.composer.addPass(renderPass);

        // Bloom
        this.effects.bloom = new BloomEffect({
            intensity: 1.0,
            luminanceThreshold: 0.4,
            luminanceSmoothing: 0.9
        });

        // Glitch
        this.effects.glitch = new GlitchEffect();
        this.effects.glitch.mode = 0; // Disabled by default (custom control)
        this.effects.glitch.minDelay = 0.5;
        this.effects.glitch.maxDelay = 1.0;
        this.effects.glitch.minDuration = 0.1;
        this.effects.glitch.maxDuration = 0.3;
        this.effects.glitch.minStrength = 0.1;
        this.effects.glitch.maxStrength = 0.3;
        this.effects.glitch.ratio = 0; // Manual trigger

        // Chromatic Aberration
        this.effects.chromatic = new ChromaticAberrationEffect({
            offset: new THREE.Vector2(0.002, 0.002)
        });

        const bloomPass = new EffectPass(this.engine.camera, this.effects.bloom);
        const glitchPass = new EffectPass(this.engine.camera, this.effects.glitch);
        const chromaticPass = new EffectPass(this.engine.camera, this.effects.chromatic);

        this.composer.addPass(bloomPass);
        this.composer.addPass(glitchPass);
        this.composer.addPass(chromaticPass);
    }

    updateScene() {
        // Re-create render pass when scene changes
        if (this.composer) {
            this.composer.passes[0].scene = this.engine.sceneManager.currentScene.scene;
            this.composer.passes[0].camera = this.engine.sceneManager.currentScene.camera;
        }
    }

    render(dt) {
        if (this.composer) {
            this.composer.render(dt);
        }
    }

    resize(width, height) {
        if (this.composer) {
            this.composer.setSize(width, height);
        }
    }
}
