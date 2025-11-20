import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class ParticleScene extends Scene {
    constructor(engine) {
        super(engine);
        this.particles = null;
        this.count = 2000;
    }

    async init() {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(this.count * 3);
        const colors = new Float32Array(this.count * 3);

        for (let i = 0; i < this.count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

            colors[i * 3] = Math.random();
            colors[i * 3 + 1] = Math.random();
            colors[i * 3 + 2] = Math.random();
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        this.camera.position.z = 10;
    }

    update(time, dt, audioData) {
        if (!this.particles) return;

        const positions = this.particles.geometry.attributes.position.array;

        // Audio reaction intensity
        const intensity = 1 + audioData.high * 5;

        for (let i = 0; i < this.count; i++) {
            // Simple noise-like movement
            const i3 = i * 3;
            positions[i3 + 1] += Math.sin(time + positions[i3]) * 0.01 * intensity;

            // Wrap around
            if (positions[i3 + 1] > 10) positions[i3 + 1] = -10;
        }

        this.particles.geometry.attributes.position.needsUpdate = true;
        this.particles.rotation.y = time * 0.1;

        // Pulse size with beat
        this.particles.material.size = 0.1 + audioData.low * 0.2;
    }
}
