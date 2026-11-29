import { useEffect } from 'react';
import { setScrollLocked, startSmoothScroll } from '../scroll/smoothScroll';
import { experience, goTo, isTouring } from '../state/experience';

const OPEN_KEYS = ['ArrowDown', 'PageDown', ' ', 'Enter'];

/** Keeps the page still until the door is open; the first scroll or tap opens it. */
export function useScrollLock() {
  const phase = experience.use((s) => s.phase);

  useEffect(() => startSmoothScroll(), []);

  useEffect(() => setScrollLocked(!isTouring(phase)), [phase]);

  useEffect(() => {
    if (phase !== 'ready') return;
    const open = () => goTo('opening');
    const onWheel = (event: WheelEvent) => event.deltaY > 0 && open();
    const onKey = (event: KeyboardEvent) => OPEN_KEYS.includes(event.key) && open();
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchend', open, { passive: true });
    window.addEventListener('click', open);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchend', open);
      window.removeEventListener('click', open);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase]);
}
