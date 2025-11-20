import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

export class DNAHelixScene extends Scene {
    constructor(engine) {
        super(engine);
        this.group = new THREE.Group();
    }

    async init() {
        const sphereGeo = new THREE.SphereGeometry(0.5, 16, 16);
        const barGeo = new THREE.CylinderGeometry(0.2, 0.2, 4, 8);
        const material = new THREE.MeshNormalMaterial();

        const count = 20;
        const spacing = 2;

        for (let i = 0; i < count; i++) {
            const y = (i - count / 2) * spacing;
            const angle = i * 0.5;

            // Strands
            const s1 = new THREE.Mesh(sphereGeo, material);
            s1.position.set(Math.cos(angle) * 4, y, Math.sin(angle) * 4);

            const s2 = new THREE.Mesh(sphereGeo, material);
            s2.position.set(Math.cos(angle + Math.PI) * 4, y, Math.sin(angle + Math.PI) * 4);

            // Connector
            const bar = new THREE.Mesh(barGeo, material);
            bar.position.set(0, y, 0);
            bar.rotation.y = -angle;
            bar.rotation.z = Math.PI / 2;

            this.group.add(s1, s2, bar);
        }

        this.scene.add(this.group);
        this.camera.position.set(0, 0, 40);
    }

    update(time, dt, audioData) {
        this.group.rotation.y = time * 0.5;

        // Twist effect on beat
        const twist = Math.sin(time) * audioData.low;
        this.group.children.forEach((child, i) => {
            // Simple scale pulse
            child.scale.setScalar(1 + audioData.mid * 0.5);
        });

        this.camera.position.z = 40 - audioData.high * 10;
    }
}
