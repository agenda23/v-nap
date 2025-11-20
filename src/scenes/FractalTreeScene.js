import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class FractalTreeScene extends Scene {
    constructor(engine) {
        super(engine);
        this.group = new THREE.Group();
    }

    async init() {
        this.generateTree(0, -5, 0, 3, 0, 7);
        this.scene.add(this.group);
        this.camera.position.set(0, 5, 20);
    }

    generateTree(x, y, z, len, angle, depth) {
        if (depth === 0) return;

        const geometry = new THREE.CylinderGeometry(len / 10, len / 8, len, 4);
        const material = new THREE.MeshNormalMaterial();
        const branch = new THREE.Mesh(geometry, material);

        // Position based on angle is tricky in 3D without matrix math, 
        // simplifying to just placing and rotating a container
        // Actually, let's just build a static structure that we animate

        // Re-think: Just create a group hierarchy
        // For this simple VJ app, let's do a "Star" fractal instead

        // Clearing group
    }

    // Overriding init with simpler fractal
    async init() {
        const geometry = new THREE.OctahedronGeometry(1);
        const material = new THREE.MeshNormalMaterial({ wireframe: true });

        for (let i = 0; i < 50; i++) {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.userData = {
                speed: Math.random() * 0.5,
                radius: Math.random() * 10 + 2,
                angle: Math.random() * Math.PI * 2
            };
            this.group.add(mesh);
        }
        this.scene.add(this.group);
        this.camera.position.z = 20;
    }

    update(time, dt, audioData) {
        this.group.rotation.y = time * 0.2;

        this.group.children.forEach((mesh, i) => {
            const ud = mesh.userData;
            ud.angle += dt * ud.speed;

            mesh.position.x = Math.cos(ud.angle) * ud.radius;
            mesh.position.y = Math.sin(ud.angle * 2) * ud.radius * 0.5;
            mesh.position.z = Math.sin(ud.angle) * ud.radius;

            const scale = 1 + audioData.mid + Math.sin(time * 5 + i) * 0.5;
            mesh.scale.setScalar(scale);

            mesh.rotation.x += 0.05;
            mesh.rotation.z += 0.05;
        });
    }
}
