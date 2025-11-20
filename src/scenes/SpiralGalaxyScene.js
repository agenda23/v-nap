import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class SpiralGalaxyScene extends Scene {
    constructor(engine) {
        super(engine);
        this.points = null;
        this.count = 5000;
    }

    async init() {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(this.count * 3);
        const colors = new Float32Array(this.count * 3);

        const arms = 3;
        const radius = 10;

        for (let i = 0; i < this.count; i++) {
            const r = Math.random() * radius;
            const spin = r * arms;
            const angle = (i / this.count) * Math.PI * 2 * arms + spin;

            const x = Math.cos(angle) * r;
            const y = (Math.random() - 0.5) * (radius - r) * 0.5; // Flattened
            const z = Math.sin(angle) * r;

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Color gradient
            const color = new THREE.Color();
            color.setHSL(r / radius, 0.8, 0.5);
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.points = new THREE.Points(geometry, material);
        this.scene.add(this.points);

        this.camera.position.set(0, 10, 10);
        this.camera.lookAt(0, 0, 0);
    }

    update(time, dt, audioData) {
        if (!this.points) return;

        this.points.rotation.y = -time * 0.2;

        // Pulse size
        this.points.material.size = 0.1 + audioData.high * 0.2;

        // Vertical expansion on beat
        this.points.scale.y = 1 + audioData.low * 2;
    }
}
