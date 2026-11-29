import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { experience } from '../state/experience';

/** Long enough for the pull back from the loader to settle. */
const SETTLE_MS = 2200;

/**
 * Stops the render loop while nothing moves (behind the loader and in front of the
 * closed door), which saves battery and keeps the page responsive.
 */
export function FrameGate() {
  const setFrameloop = useThree((state) => state.setFrameloop);
  const invalidate = useThree((state) => state.invalidate);
  const since = useRef(0);

  useEffect(() => {
    let last = experience.get().phase;
    return experience.subscribe(() => {
      const { phase } = experience.get();
      if (phase === last) return;
      last = phase;
      since.current = performance.now();
      setFrameloop('always');
      invalidate();
    });
  }, [setFrameloop, invalidate]);

  useFrame(() => {
    const { phase, sceneReady } = experience.get();
    const idle =
      (phase === 'loading' && sceneReady) ||
      (phase === 'ready' && performance.now() - since.current > SETTLE_MS);
    if (idle) setFrameloop('demand');
  });

  return null;
}
