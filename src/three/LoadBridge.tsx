import { useProgress } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { experience } from '../state/experience';

/** Mirrors loader progress into the DOM side store. */
export function LoadProgress() {
  useEffect(() => {
    const report = ({ progress }: { progress: number }) =>
      // Deferred, because the loading manager fires while other components render.
      queueMicrotask(() => experience.set({ assetProgress: progress }));
    report(useProgress.getState());
    return useProgress.subscribe(report);
  }, []);
  return null;
}

/** Mount next to suspending assets: it only renders frames once they all resolved. */
export function SceneReady() {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) experience.set({ sceneReady: true });
  });
  return null;
}
