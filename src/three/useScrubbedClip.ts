import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { AnimationClip, AnimationMixer, LoopOnce, Object3D } from 'three';

/** Drives one named clip from a 0..1 value read every frame. */
export function useScrubbedClip(
  scene: Object3D,
  animations: AnimationClip[],
  name: string,
  value: () => number,
) {
  const driver = useRef<{ mixer: AnimationMixer; duration: number } | null>(null);

  useEffect(() => {
    const clip = AnimationClip.findByName(animations, name);
    if (!clip) return;
    const mixer = new AnimationMixer(scene);
    const action = mixer.clipAction(clip);
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.play();
    driver.current = { mixer, duration: clip.duration };
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(scene);
      driver.current = null;
    };
  }, [scene, animations, name]);

  useFrame(() => {
    const current = driver.current;
    if (!current) return;
    // Stay just short of the end so the action never counts as finished.
    current.mixer.setTime(Math.min(value(), 0.999) * current.duration);
  });
}
