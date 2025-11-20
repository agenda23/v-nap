import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

// Since we don't have FontLoader easily available without assets, 
// we'll use a procedural approach or simple geometry to form letters "VJ"
export class FloatingTextScene extends Scene {
    constructor(engine) {
        super(engine);
        this.group = new THREE.Group();
    }

    async init() {
        const material = new THREE.MeshBasicMaterial({ color: 0xffffff });

        // V
        const v1 = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 1), material);
        v1.position.set(-2, 0, 0);
        v1.rotation.z = -0.3;

        const v2 = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 1), material);
        v2.position.set(-1, 0, 0);
        v2.rotation.z = 0.3;

        // J
        const j1 = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 1), material);
        j1.position.set(2, 0, 0);

        const j2 = new THREE.Mesh(new THREE.BoxGeometry(3, 1, 1), material);
        j2.position.set(1, -2.5, 0);

        this.group.add(v1, v2, j1, j2);
        this.scene.add(this.group);

        this.camera.position.z = 15;
    }

    update(time, dt, audioData) {
        this.group.rotation.y = Math.sin(time) * 0.5;
        this.group.rotation.x = Math.cos(time * 0.5) * 0.2;

        const scale = 1 + audioData.low;
        this.group.scale.set(scale, scale, scale);

        // Color cycle
        this.group.children.forEach(mesh => {
            mesh.material.color.setHSL((time * 0.1) % 1, 1, 0.5 + audioData.high * 0.5);
        });
    }
}
