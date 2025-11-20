import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class AudioWaveformScene extends Scene {
    constructor(engine) {
        super(engine);
        this.line = null;
        this.points = 512; // Match FFT size
    }

    async init() {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(this.points * 3);

        for (let i = 0; i < this.points; i++) {
            positions[i * 3] = (i / this.points) * 20 - 10; // x: -10 to 10
            positions[i * 3 + 1] = 0; // y
            positions[i * 3 + 2] = 0; // z
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.LineBasicMaterial({ color: 0x00ffff });
        this.line = new THREE.Line(geometry, material);

        this.scene.add(this.line);
        this.camera.position.z = 15;
    }

    update(time, dt, audioData) {
        if (!this.line) return;

        const positions = this.line.geometry.attributes.position.array;
        const dataArray = this.engine.audioManager.dataArray; // Direct access to raw data

        if (dataArray) {
            for (let i = 0; i < this.points; i++) {
                // Map frequency data to Y position
                // Use a circular buffer or just map directly
                const val = dataArray[i] || 0;
                positions[i * 3 + 1] = (val / 255) * 5;

                // Add some Z movement for 3D effect
                positions[i * 3 + 2] = Math.sin(time + i * 0.1) * 2;
            }
            this.line.geometry.attributes.position.needsUpdate = true;
        }

        this.line.rotation.x = time * 0.2;
    }
}
