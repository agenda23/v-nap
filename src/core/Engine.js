import * as THREE from 'three';
import { AudioManager } from './AudioManager.js';
import { MidiManager } from './MidiManager.js';
import { SceneManager } from './SceneManager.js';
import { EffectManager } from '../effects/EffectManager.js';

export class Engine {
    constructor() {
        this.renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false, depth: false });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        document.body.appendChild(this.renderer.domElement);

        this.audioManager = new AudioManager();
        this.midiManager = new MidiManager();
        this.sceneManager = new SceneManager(this);
        this.effectManager = new EffectManager(this);

        this.clock = new THREE.Clock();
        this.isPlaying = false;

        window.addEventListener('resize', this.resize.bind(this));

        // Start audio on click (browser policy)
        document.addEventListener('click', () => {
            if (!this.audioManager.isReady) {
                this.audioManager.setup();
            }
        }, { once: true });

        this.midiManager.setup();
    }

    resize() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.sceneManager.resize(window.innerWidth, window.innerHeight);
        this.effectManager.resize(window.innerWidth, window.innerHeight);
    }

    start() {
        this.isPlaying = true;
        // Initialize effects after first scene is set
        if (this.sceneManager.currentScene) {
            this.effectManager.setup();
        }
        this.loop();
    }

    loop() {
        if (!this.isPlaying) return;

        const time = this.clock.getElapsedTime();
        const dt = this.clock.getDelta();

        this.audioManager.update();
        this.sceneManager.update(time, dt);

        if (this.sceneManager.currentScene) {
            this.effectManager.render(dt);
        }

        requestAnimationFrame(this.loop.bind(this));
    }
}
