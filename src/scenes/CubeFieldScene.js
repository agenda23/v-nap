import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class CubeFieldScene extends Scene {
    constructor(engine) {
        super(engine);
        this.cubes = [];
        this.group = new THREE.Group();
    }

    async init() {
        const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
        const material = new THREE.MeshNormalMaterial();

        for (let x = -5; x <= 5; x++) {
            for (let y = -5; y <= 5; y++) {
                for (let z = -5; z <= 5; z++) {
                    // Skip center to leave room for camera
                    if (Math.abs(x) < 2 && Math.abs(y) < 2 && Math.abs(z) < 2) continue;

                    const cube = new THREE.Mesh(geometry, material);
                    cube.position.set(x, y, z);
                    this.cubes.push(cube);
                    this.group.add(cube);
                }
            }
        }

        this.scene.add(this.group);
        this.camera.position.z = 15;
    }

    update(time, dt, audioData) {
        // Rotate entire group
        this.group.rotation.x += 0.005;
        this.group.rotation.y += 0.01;

        // Animate individual cubes
        const scale = 0.5 + audioData.mid;

        this.cubes.forEach((cube, i) => {
            // Wave effect
            const dist = cube.position.length();
            const offset = Math.sin(dist - time * 2);

            cube.scale.setScalar(scale * (0.8 + offset * 0.2));

            cube.rotation.x += 0.02 * audioData.high;
            cube.rotation.y += 0.02 * audioData.high;
        });

        // Camera zoom on beat
        this.camera.position.z = 15 - audioData.low * 5;
    }
}
