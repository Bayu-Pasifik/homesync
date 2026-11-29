import { useEffect } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { experience } from '../state/experience';
import { view } from '../state/view';
import './CutFade.css';

const FADE = 260;

/** Replaces the travelling camera with a fade between devices. */
export function CutFade() {
  const reduced = useReducedMotion();
  const section = experience.use((s) => s.section);
  const veiled = view.use((s) => s.veiled);

  useEffect(() => {
    if (!reduced || section === view.get().section) return;
    view.set({ veiled: true });
    // The camera moves only once the veil fully covers the scene.
    const timer = setTimeout(() => view.set({ section, veiled: false }), FADE);
    return () => clearTimeout(timer);
  }, [reduced, section]);

  if (!reduced) return null;
  return <div className={`cut-fade ${veiled ? 'is-veiled' : ''}`} aria-hidden="true" />;
}
