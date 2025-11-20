import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class HexagonPulseScene extends Scene {
    constructor(engine) {
        super(engine);
        this.hexagons = [];
        this.group = new THREE.Group();
    }

    async init() {
        const geometry = new THREE.CylinderGeometry(1, 1, 0.5, 6);
        const material = new THREE.MeshNormalMaterial({ wireframe: false });

        const spacing = 2.5;
        for (let x = -5; x <= 5; x++) {
            for (let z = -5; z <= 5; z++) {
                const hex = new THREE.Mesh(geometry, material);
                // Offset every other row
                const xPos = x * spacing + (z % 2) * (spacing / 2);
                const zPos = z * spacing * 0.866;

                hex.position.set(xPos, 0, zPos);
                hex.rotation.x = Math.PI / 2;

                this.hexagons.push(hex);
                this.group.add(hex);
            }
        }

        this.scene.add(this.group);
        this.camera.position.set(0, 15, 0);
        this.camera.lookAt(0, 0, 0);
    }

    update(time, dt, audioData) {
        this.group.rotation.z = time * 0.1;

        this.hexagons.forEach((hex, i) => {
            const dist = hex.position.length();
            const offset = Math.sin(dist * 0.5 - time * 3);

            // Scale based on audio and distance wave
            const scale = 1 + audioData.mid * 2 + offset * 0.5;
            hex.scale.setScalar(Math.max(0.1, scale));

            // Color/Material pulse (if we had custom material, for now just scale)
        });
    }
}
