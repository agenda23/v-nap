import { Pane } from 'tweakpane';

export class Controls {
    constructor(engine) {
        this.engine = engine;
        this.pane = new Pane({ title: 'Visual Controls' });
        this.params = {
            scene: 'tunnel',
            audioSensitivity: 1.0,
            speed: 0.5
        };

        this.setup();
    }

    setup() {
        // Scene Selection
        this.pane.addBinding(this.params, 'scene', {
            options: {
                Tunnel: 'tunnel',
                Particles: 'particles',
                Shader: 'shader',
                Retro: 'retro',
                Cubes: 'cubes',
                Hexagon: 'hexagon',
                Waveform: 'waveform',
                Galaxy: 'galaxy',
                Matrix: 'matrix',
                Kaleidoscope: 'kaleidoscope',
                Text: 'text',
                DNA: 'dna',
                GlitchCubes: 'glitch',
                NeonCity: 'neon',
                Fractal: 'fractal'
            }
        }).on('change', (ev) => {
            this.engine.sceneManager.switchScene(ev.value);
        });

        // Global Parameters
        const folder = this.pane.addFolder({ title: 'Global' });

        folder.addBinding(this.params, 'audioSensitivity', {
            min: 0, max: 5
        });

        folder.addBinding(this.params, 'speed', {
            min: 0, max: 2
        });

        folder.addButton({ title: 'Toggle Fullscreen' }).on('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        });

        // Effects
        const effectFolder = this.pane.addFolder({ title: 'Effects' });

        effectFolder.addBinding(this.engine.effectManager.effects.bloom, 'intensity', {
            min: 0, max: 5, label: 'Bloom'
        });

        effectFolder.addBinding(this.engine.effectManager.effects.glitch, 'mode', {
            options: { Off: 0, Sporadic: 1, Constant: 2 },
            label: 'Glitch Mode'
        });

        effectFolder.addBinding(this.engine.effectManager.effects.chromatic.offset, 'x', {
            min: 0, max: 0.01, label: 'RGB Shift'
        });

        // Audio / BPM
        const audioFolder = this.pane.addFolder({ title: 'Audio / BPM' });
        this.audioMonitor = {
            low: 0,
            mid: 0,
            high: 0
        };

        audioFolder.addBinding(this.engine.audioManager, 'useBPM', {
            label: 'Use BPM Mode'
        });

        audioFolder.addBinding(this.engine.audioManager, 'bpm', {
            min: 60, max: 200, label: 'BPM'
        });

        audioFolder.addBinding(this.audioMonitor, 'low', { readonly: true, min: 0, max: 255, view: 'graph' });
        audioFolder.addBinding(this.audioMonitor, 'mid', { readonly: true, min: 0, max: 255, view: 'graph' });
        audioFolder.addBinding(this.audioMonitor, 'high', { readonly: true, min: 0, max: 255, view: 'graph' });

        // MIDI Mapping Example
        this.engine.midiManager.addListener((key, value) => {
            // Map CC 1 (Mod Wheel) to Glitch Ratio
            if (key.endsWith('-1')) {
                this.engine.effectManager.effects.glitch.ratio = value / 127;
            }
            // Map CC 2 to Bloom Intensity
            if (key.endsWith('-2')) {
                this.engine.effectManager.effects.bloom.intensity = (value / 127) * 5;
            }
            // Map CC 3 to Speed
            if (key.endsWith('-3')) {
                this.params.speed = (value / 127) * 2;
                this.pane.refresh();
            }
        });

        this.setupInputListeners();
    }

    setupInputListeners() {
        // Scene mapping for keyboard
        const sceneKeys = {
            'Digit1': 'tunnel',
            'Digit2': 'particles',
            'Digit3': 'shader',
            'Digit4': 'retro',
            'Digit5': 'cubes',
            'Digit6': 'hexagon',
            'Digit7': 'waveform',
            'Digit8': 'galaxy',
            'Digit9': 'matrix',
            'Digit0': 'kaleidoscope',
            'KeyQ': 'text',
            'KeyW': 'dna',
            'KeyE': 'glitch',
            'KeyR': 'neon',
            'KeyT': 'fractal'
        };

        window.addEventListener('keydown', (e) => {
            // Scene Switching
            if (sceneKeys[e.code]) {
                this.params.scene = sceneKeys[e.code];
                this.engine.sceneManager.switchScene(this.params.scene);
                this.pane.refresh();
            }

            // Keyboard Zoom (Arrow Keys)
            if (this.engine.sceneManager.currentScene) {
                const camera = this.engine.sceneManager.currentScene.camera;
                if (e.code === 'ArrowUp') {
                    camera.position.z -= 1;
                } else if (e.code === 'ArrowDown') {
                    camera.position.z += 1;
                }
            }
        });

        // Mouse Wheel Zoom
        window.addEventListener('wheel', (e) => {
            if (this.engine.sceneManager.currentScene) {
                const camera = this.engine.sceneManager.currentScene.camera;
                camera.position.z += e.deltaY * 0.01;
            }
        });
    }

    update() {
        // Update monitors
        if (this.engine.audioManager.isReady) {
            this.audioMonitor.low = this.engine.audioManager.getLow();
            this.audioMonitor.mid = this.engine.audioManager.getMid();
            this.audioMonitor.high = this.engine.audioManager.getHigh();
            this.pane.refresh();
        }
    }
}
