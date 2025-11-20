import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class MatrixRainScene extends Scene {
    constructor(engine) {
        super(engine);
        this.drops = [];
        this.group = new THREE.Group();
    }

    async init() {
        // Simple lines for now, text is expensive without font loader
        const geometry = new THREE.BoxGeometry(0.1, 1, 0.1);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });

        for (let i = 0; i < 500; i++) {
            const drop = new THREE.Mesh(geometry, material);
            drop.position.set(
                (Math.random() - 0.5) * 40,
                Math.random() * 40 - 20,
                (Math.random() - 0.5) * 20
            );
            drop.userData = { speed: Math.random() * 0.5 + 0.1 };
            this.drops.push(drop);
            this.group.add(drop);
        }

        this.scene.add(this.group);
        this.camera.position.z = 15;
    }

    update(time, dt, audioData) {
        const speedMultiplier = 1 + audioData.high * 5;

        this.drops.forEach(drop => {
            drop.position.y -= drop.userData.speed * speedMultiplier;
            if (drop.position.y < -20) {
                drop.position.y = 20;
            }

            // Glitch effect on beat
            if (audioData.low > 0.8 && Math.random() > 0.9) {
                drop.position.x += (Math.random() - 0.5);
            }
        });
    }
}
