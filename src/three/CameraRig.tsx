import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { PerspectiveCamera } from 'three';
import cameraData from '../data/camera.json';
import { experience } from '../state/experience';
import { applyPose, mixPose, toPose } from './pose';

const LOADING = toPose(cameraData.loading);
const READY = toPose(cameraData.ready);

export function CameraRig() {
  const current = useRef(toPose(cameraData.loading));

  useFrame(({ camera }, delta) => {
    const wanted = experience.get().phase === 'loading' ? LOADING : READY;
    // Damping turns the jump from the loader close-up into a smooth pull back.
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3.2);
    mixPose(current.current, current.current, wanted, ease);
    applyPose(camera as PerspectiveCamera, current.current);
  });

  return null;
}
