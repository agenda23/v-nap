import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class NeonCityScene extends Scene {
    constructor(engine) {
        super(engine);
        this.buildings = [];
        this.speed = 20;
    }

    async init() {
        const geometry = new THREE.BoxGeometry(2, 10, 2);
        const material = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            wireframe: true
        });

        for (let i = 0; i < 40; i++) {
            const building = new THREE.Mesh(geometry, material);
            this.resetBuilding(building);
            // Spread out initially
            building.position.z = -Math.random() * 100;
            this.buildings.push(building);
            this.scene.add(building);
        }

        // Ground grid
        const grid = new THREE.GridHelper(100, 20, 0xff00ff, 0xff00ff);
        grid.position.y = -5;
        this.scene.add(grid);

        this.camera.position.set(0, 2, 10);
    }

    resetBuilding(b) {
        b.position.x = (Math.random() - 0.5) * 40;
        // Keep center clear
        if (Math.abs(b.position.x) < 5) b.position.x += 10 * Math.sign(b.position.x);

        b.position.y = Math.random() * 5;
        b.position.z = -100;
        b.scale.y = Math.random() * 2 + 1;
    }

    update(time, dt, audioData) {
        const currentSpeed = this.speed * (1 + audioData.low);

        this.buildings.forEach(b => {
            b.position.z += dt * currentSpeed;
            if (b.position.z > 20) {
                this.resetBuilding(b);
            }

            // Pulse color
            const hue = (time * 0.1 + b.position.z * 0.01) % 1;
            b.material.color.setHSL(hue, 1, 0.5);
        });
    }
}
