import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

const DURATION = 600;

/** Eases from the previously shown number to the new one. */
export function useCountUp(target: number) {
  const [value, setValue] = useState(target);
  const shown = useRef(target);

  useEffect(() => {
    const from = shown.current;
    const start = performance.now();
    const duration = prefersReducedMotion() ? 1 : DURATION;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      shown.current = from + (target - from) * (1 - (1 - t) ** 3);
      setValue(shown.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}
