import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class GlitchCubesScene extends Scene {
    constructor(engine) {
        super(engine);
        this.mesh = null;
        this.count = 1000;
        this.dummy = new THREE.Object3D();
    }

    async init() {
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshNormalMaterial();

        this.mesh = new THREE.InstancedMesh(geometry, material, this.count);

        for (let i = 0; i < this.count; i++) {
            this.dummy.position.set(
                (Math.random() - 0.5) * 40,
                (Math.random() - 0.5) * 40,
                (Math.random() - 0.5) * 40
            );
            this.dummy.updateMatrix();
            this.mesh.setMatrixAt(i, this.dummy.matrix);
        }

        this.scene.add(this.mesh);
        this.camera.position.z = 30;
    }

    update(time, dt, audioData) {
        if (!this.mesh) return;

        // Randomly update some cubes
        if (audioData.high > 0.1) {
            for (let i = 0; i < 50; i++) {
                const idx = Math.floor(Math.random() * this.count);
                this.dummy.position.set(
                    (Math.random() - 0.5) * 40,
                    (Math.random() - 0.5) * 40,
                    (Math.random() - 0.5) * 40
                );
                this.dummy.rotation.set(
                    Math.random() * Math.PI,
                    Math.random() * Math.PI,
                    Math.random() * Math.PI
                );
                const scale = Math.random() * 2 * audioData.low;
                this.dummy.scale.set(scale, scale, scale);

                this.dummy.updateMatrix();
                this.mesh.setMatrixAt(idx, this.dummy.matrix);
            }
            this.mesh.instanceMatrix.needsUpdate = true;
        }

        this.mesh.rotation.y = time * 0.1;
    }
}
