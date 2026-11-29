import { Environment } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { ACESFilmicToneMapping } from 'three';
import render from '../data/render.json';
import { useIsMobile } from '../hooks/useIsMobile';
import { ASSETS } from './assets';
import { AnchorTracker } from './AnchorTracker';
import { CameraRig } from './CameraRig';
import { Devices } from './Devices';
import { Entry } from './devices/Entry';
import { Effects } from './effects/Effects';
import { LoadProgress, SceneReady } from './LoadBridge';
import { RoomModel } from './RoomModel';

export default function Scene() {
  // No real time shadows anywhere: the room relies on its lightmap.
  const mobile = useIsMobile();

  return (
    <Canvas
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ position: [-0.81, 1.16, 3.85], fov: 40, near: 0.05, far: 60 }}
      gl={{ toneMapping: ACESFilmicToneMapping, toneMappingExposure: render.exposure }}
    >
      <color attach="background" args={[render.background]} />
      <LoadProgress />
      <CameraRig />
      <Suspense fallback={null}>
        <Environment files={ASSETS.hdri} environmentIntensity={render.environmentIntensity} />
        <RoomModel />
        <Entry />
        <SceneReady />
      </Suspense>
      {/* A separate boundary, so these never hold back the loader. */}
      <Suspense fallback={null}>
        <Devices />
        <Effects />
      </Suspense>
      <AnchorTracker />
    </Canvas>
  );
}
