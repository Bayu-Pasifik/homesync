import { Environment } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { ACESFilmicToneMapping } from 'three';
import render from '../data/render.json';
import { ASSETS } from './assets';
import { Devices } from './Devices';
import { LoadProgress, SceneReady } from './LoadBridge';
import { RoomModel } from './RoomModel';

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [-1.5, 1.65, 2.8], fov: 62, near: 0.05, far: 60 }}
      gl={{ toneMapping: ACESFilmicToneMapping, toneMappingExposure: render.exposure }}
      onCreated={({ camera }) => camera.lookAt(0.5, 0.95, -1.5)}
    >
      <color attach="background" args={[render.background]} />
      <LoadProgress />
      <Suspense fallback={null}>
        <Environment files={ASSETS.hdri} environmentIntensity={render.environmentIntensity} />
        <RoomModel />
        <Devices />
        <SceneReady />
      </Suspense>
    </Canvas>
  );
}
