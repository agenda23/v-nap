import './style.css'
import { Engine } from './core/Engine.js';
import { TunnelScene } from './scenes/TunnelScene.js';
import { ParticleScene } from './scenes/ParticleScene.js';
import { ShaderScene } from './scenes/ShaderScene.js';
import { RetroGridScene } from './scenes/RetroGridScene.js';
import { CubeFieldScene } from './scenes/CubeFieldScene.js';
import { HexagonPulseScene } from './scenes/HexagonPulseScene.js';
import { AudioWaveformScene } from './scenes/AudioWaveformScene.js';
import { SpiralGalaxyScene } from './scenes/SpiralGalaxyScene.js';
import { MatrixRainScene } from './scenes/MatrixRainScene.js';
import { KaleidoscopeScene } from './scenes/KaleidoscopeScene.js';
import { FloatingTextScene } from './scenes/FloatingTextScene.js';
import { DNAHelixScene } from './scenes/DNAHelixScene.js';
import { GlitchCubesScene } from './scenes/GlitchCubesScene.js';
import { NeonCityScene } from './scenes/NeonCityScene.js';
import { FractalTreeScene } from './scenes/FractalTreeScene.js';
import { Controls } from './ui/Controls.js';

const engine = new Engine();

// Register scenes
engine.sceneManager.registerScene('tunnel', TunnelScene);
engine.sceneManager.registerScene('particles', ParticleScene);
engine.sceneManager.registerScene('shader', ShaderScene);
engine.sceneManager.registerScene('retro', RetroGridScene);
engine.sceneManager.registerScene('cubes', CubeFieldScene);
engine.sceneManager.registerScene('hexagon', HexagonPulseScene);
engine.sceneManager.registerScene('waveform', AudioWaveformScene);
engine.sceneManager.registerScene('galaxy', SpiralGalaxyScene);
engine.sceneManager.registerScene('matrix', MatrixRainScene);
engine.sceneManager.registerScene('kaleidoscope', KaleidoscopeScene);
engine.sceneManager.registerScene('text', FloatingTextScene);
engine.sceneManager.registerScene('dna', DNAHelixScene);
engine.sceneManager.registerScene('glitch', GlitchCubesScene);
engine.sceneManager.registerScene('neon', NeonCityScene);
engine.sceneManager.registerScene('fractal', FractalTreeScene);

(async () => {
  // Start with tunnel scene
  await engine.sceneManager.switchScene('tunnel');
  engine.start();

  // Initialize UI
  const controls = new Controls(engine);

  // Hook controls update into loop (hacky but works for now, better to add to engine)
  const originalLoop = engine.loop.bind(engine);
  engine.loop = () => {
    controls.update();
    originalLoop();
  };
})();
