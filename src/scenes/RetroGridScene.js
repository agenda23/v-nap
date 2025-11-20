import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class RetroGridScene extends Scene {
    constructor(engine) {
        super(engine);
        this.grid = null;
        this.mountains = [];
        this.speed = 1;
    }

    async init() {
        // Grid
        const gridHelper = new THREE.GridHelper(100, 50, 0xff00ff, 0x0000ff);
        this.grid = gridHelper;
        this.scene.add(this.grid);

        // Mountains (Wireframe lines)
        const geometry = new THREE.ConeGeometry(5, 10, 4, 1, true);
        const material = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            wireframe: true
        });

        for (let i = 0; i < 10; i++) {
            const mountain = new THREE.Mesh(geometry, material);
            mountain.position.set(
                (Math.random() - 0.5) * 80,
                0,
                -Math.random() * 50 - 20
            );
            this.mountains.push(mountain);
            this.scene.add(mountain);
        }

        this.camera.position.set(0, 5, 10);
        this.camera.lookAt(0, 0, -20);
    }

    update(time, dt, audioData) {
        if (!this.grid) return;

        // Move grid
        this.grid.position.z = (time * 10 * this.speed) % 2;

        // Pulse grid color
        const hue = (time * 0.05) % 1;
        this.grid.material.color.setHSL(hue, 1, 0.5);

        // Move mountains
        this.mountains.forEach((m, i) => {
            m.position.z += dt * 10 * this.speed;
            if (m.position.z > 10) {
                m.position.z = -50;
                m.position.x = (Math.random() - 0.5) * 80;
            }
            // React to beat
            const scale = 1 + audioData.low * 2;
            m.scale.set(scale, scale, scale);
        });
    }
}
