import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class KaleidoscopeScene extends Scene {
    constructor(engine) {
        super(engine);
        this.group = new THREE.Group();
    }

    async init() {
        const geometry = new THREE.TetrahedronGeometry(1);
        const material = new THREE.MeshNormalMaterial();

        const count = 12;
        for (let i = 0; i < count; i++) {
            const mesh = new THREE.Mesh(geometry, material);
            const angle = (i / count) * Math.PI * 2;
            mesh.position.set(Math.cos(angle) * 5, Math.sin(angle) * 5, 0);
            this.group.add(mesh);
        }

        // Create multiple rings
        const group2 = this.group.clone();
        group2.scale.set(0.5, 0.5, 0.5);
        group2.rotation.z = 0.5;
        this.group.add(group2);

        this.scene.add(this.group);
        this.camera.position.z = 15;
    }

    update(time, dt, audioData) {
        this.group.rotation.z += 0.01 * (1 + audioData.mid);

        this.group.children.forEach((child, i) => {
            if (child.isMesh) {
                child.rotation.x += 0.05;
                child.rotation.y += 0.05;
                child.scale.setScalar(1 + audioData.low);
            }
        });

        // Zoom effect
        this.camera.position.z = 15 - audioData.high * 5;
        this.camera.rotation.z = Math.sin(time) * 0.2;
    }
}
