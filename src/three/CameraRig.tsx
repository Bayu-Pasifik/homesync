import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { PerspectiveCamera } from 'three';
import cameraData from '../data/camera.json';
import { experience, isTouring } from '../state/experience';
import { motion } from '../state/motion';
import { view } from '../state/view';
import { SECTIONS, stopOf } from '../timeline/sections';
import { entrancePose, LOADING, READY, tourPose } from './cameraPath';
import { framingFor } from './framing';
import { applyPose, createPose, mixPose, toPose } from './pose';

export function CameraRig() {
  const current = useRef(toPose(cameraData.loading));
  const goal = useRef(createPose());
  const shift = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  useFrame(({ camera, size }, delta) => {
    const { phase, section } = experience.get();
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3.2);
    if (phase === 'loading' || phase === 'ready') {
      // Damping turns the jump from the loader close-up into a smooth pull back.
      mixPose(current.current, current.current, phase === 'ready' ? READY : LOADING, ease);
    } else if (isTouring(phase)) {
      // Reduced motion holds one still pose per section; CutFade hides the change.
      const still = SECTIONS[view.get().section]!.id;
      tourPose(current.current, reduced ? stopOf(still) : motion.progress);
    } else {
      entrancePose(goal.current, motion.enter);
      // Blends out of an unfinished pull back before the walk starts.
      mixPose(current.current, current.current, goal.current, motion.enter < 0.05 ? 0.12 : 1);
    }
    const shown = reduced ? view.get().section : section;
    const framing = isTouring(phase) ? framingFor(shown, size.width) : { x: 0, y: 0 };
    const follow = reduced ? 1 : ease;
    shift.current.x += (framing.x - shift.current.x) * follow;
    shift.current.y += (framing.y - shift.current.y) * follow;
    applyPose(camera as PerspectiveCamera, current.current, shift.current, size);
  });

  return null;
}
