import { useEffect, useState } from 'react';
import { experience } from '../state/experience';

const MIN_DURATION = 1200;

/**
 * Displayed percentage: follows real progress, never moves backwards and takes at
 * least MIN_DURATION so the loader does not flash.
 */
export function useLoadingPercent() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let shown = 0;
    let frame = 0;
    const tick = (now: number) => {
      const { assetProgress, sceneReady } = experience.get();
      const real = sceneReady ? 100 : Math.min(95, assetProgress * 0.95);
      const limit = ((now - start) / MIN_DURATION) * 100;
      const target = Math.max(shown, Math.min(real, limit, 100));
      shown += (target - shown) * 0.25;
      if (target >= 100 && shown > 99.4) shown = 100;
      setPercent(Math.floor(shown));
      if (shown < 100) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return percent;
}
