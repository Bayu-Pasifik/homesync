import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { PerspectiveCamera } from 'three';
import cameraData from '../data/camera.json';
import { experience } from '../state/experience';
import { motion } from '../state/motion';
import { entrancePose, LOADING, READY } from './cameraPath';
import { applyPose, createPose, mixPose, toPose } from './pose';

export function CameraRig() {
  const current = useRef(toPose(cameraData.loading));
  const goal = useRef(createPose());

  useFrame(({ camera }, delta) => {
    const { phase } = experience.get();
    if (phase === 'loading' || phase === 'ready') {
      // Damping turns the jump from the loader close-up into a smooth pull back.
      const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3.2);
      mixPose(current.current, current.current, phase === 'ready' ? READY : LOADING, ease);
    } else {
      entrancePose(goal.current, phase === 'opening' ? motion.enter : 1);
      // Blends out of an unfinished pull back before the walk starts.
      const follow = phase === 'opening' && motion.enter < 0.05 ? 0.12 : 1;
      mixPose(current.current, current.current, goal.current, follow);
    }
    applyPose(camera as PerspectiveCamera, current.current);
  });

  return null;
}
