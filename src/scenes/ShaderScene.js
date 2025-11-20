import * as THREE from 'three';
import { Scene } from '../core/Scene.js';

const vertexShader = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    uniform float time;
    uniform float low;
    uniform float mid;
    uniform float high;
    varying vec2 vUv;

    // Simplex 2D noise
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                 -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
    }

    void main() {
        vec2 uv = vUv;
        
        // Distort UV with noise and audio
        float n = snoise(uv * 3.0 + time * 0.5);
        uv += n * 0.1 * (1.0 + low);

        // Color generation
        vec3 color = vec3(0.0);
        
        float d = distance(uv, vec2(0.5));
        d = sin(d * 10.0 - time * 2.0);
        d = abs(d);
        d = 0.02 / d;
        
        color += vec3(d) * vec3(0.5 + mid, 0.2, 0.8 + high);
        
        gl_FragColor = vec4(color, 1.0);
    }
`;

export class ShaderScene extends Scene {
    constructor(engine) {
        super(engine);
        this.mesh = null;
        this.uniforms = {
            time: { value: 0 },
            low: { value: 0 },
            mid: { value: 0 },
            high: { value: 0 }
        };
    }

    async init() {
        const geometry = new THREE.PlaneGeometry(20, 10);
        const material = new THREE.ShaderMaterial({
            uniforms: this.uniforms,
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
            side: THREE.DoubleSide
        });

        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);

        this.camera.position.z = 5;
    }

    update(time, dt, audioData) {
        this.uniforms.time.value = time;
        this.uniforms.low.value = audioData.low;
        this.uniforms.mid.value = audioData.mid;
        this.uniforms.high.value = audioData.high;
    }
}
