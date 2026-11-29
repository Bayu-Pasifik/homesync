import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { AnimationClip, AnimationMixer, Object3D } from 'three';

/** Plays looping clips on their own clock, independent of scrolling. */
export function useAmbientClips(
  scene: Object3D,
  animations: AnimationClip[],
  names: readonly string[],
  enabled: boolean,
) {
  const mixer = useRef<AnimationMixer | null>(null);

  useEffect(() => {
    const created = new AnimationMixer(scene);
    names.forEach((name) => {
      const clip = AnimationClip.findByName(animations, name);
      if (clip) created.clipAction(clip).play();
    });
    // Applies the first frame, so a paused scene still shows the loop start.
    created.update(0);
    mixer.current = created;
    return () => {
      created.stopAllAction();
      created.uncacheRoot(scene);
      mixer.current = null;
    };
  }, [scene, animations, names]);

  useFrame((_, delta) => {
    if (enabled) mixer.current?.update(Math.min(delta, 0.1));
  });
}
