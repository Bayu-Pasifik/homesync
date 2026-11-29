import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { PerspectiveCamera } from 'three';
import cameraData from '../data/camera.json';
import { experience, isTouring } from '../state/experience';
import { motion } from '../state/motion';
import { entrancePose, LOADING, READY, tourPose } from './cameraPath';
import { framingFor } from './framing';
import { applyPose, createPose, mixPose, toPose } from './pose';

export function CameraRig() {
  const current = useRef(toPose(cameraData.loading));
  const goal = useRef(createPose());
  const shift = useRef({ x: 0, y: 0 });

  useFrame(({ camera, size }, delta) => {
    const { phase, section } = experience.get();
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3.2);
    if (phase === 'loading' || phase === 'ready') {
      // Damping turns the jump from the loader close-up into a smooth pull back.
      mixPose(current.current, current.current, phase === 'ready' ? READY : LOADING, ease);
    } else if (isTouring(phase)) {
      tourPose(current.current, motion.progress);
    } else {
      entrancePose(goal.current, motion.enter);
      // Blends out of an unfinished pull back before the walk starts.
      mixPose(current.current, current.current, goal.current, motion.enter < 0.05 ? 0.12 : 1);
    }
    const framing = isTouring(phase) ? framingFor(section, size.width) : { x: 0, y: 0 };
    shift.current.x += (framing.x - shift.current.x) * ease;
    shift.current.y += (framing.y - shift.current.y) * ease;
    applyPose(camera as PerspectiveCamera, current.current, shift.current, size);
  });

  return null;
}
