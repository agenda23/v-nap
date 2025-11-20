import * as THREE from 'three';

export class Scene {
    constructor(engine) {
        this.engine = engine;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 5;
        this.isActive = false;
    }

    init() {
        // Override this to setup the scene
    }

    update(time, dt, audioData) {
        // Override this to animate
    }

    resize(width, height) {
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
    }

    onMidiMessage(channel, value) {
        // Override to handle MIDI
    }

    destroy() {
        // Cleanup geometries, materials, etc.
        this.scene.traverse((object) => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}
