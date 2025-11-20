import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class TunnelScene extends Scene {
    constructor(engine) {
        super(engine);
        this.tunnel = null;
        this.speed = 0.5;
    }

    async init() {
        const geometry = new THREE.CylinderGeometry(1, 1, 30, 32, 64, true);
        const material = new THREE.MeshBasicMaterial({
            color: 0x00ff00,
            wireframe: true,
            side: THREE.DoubleSide
        });

        this.tunnel = new THREE.Mesh(geometry, material);
        this.tunnel.rotation.x = Math.PI / 2;
        this.scene.add(this.tunnel);

        this.camera.position.z = 5;
    }

    update(time, dt, audioData) {
        if (!this.tunnel) return;

        // Audio reactivity
        const scale = 1 + audioData.low * 2; // React to bass
        this.tunnel.scale.set(scale, scale, 1);

        // Color shift based on mid frequencies
        const hue = (time * 0.1) % 1;
        this.tunnel.material.color.setHSL(hue, 1, 0.5 + audioData.mid * 0.5);

        // Movement
        this.tunnel.position.z += this.speed * dt * 10;
        if (this.tunnel.position.z > 15) {
            this.tunnel.position.z = -15;
        }

        // Rotation
        this.tunnel.rotation.y += 0.01;
    }
}
