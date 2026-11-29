import gsap from 'gsap';
import { useEffect } from 'react';
import { experience, goTo } from '../state/experience';
import { motion } from '../state/motion';
import { prefersReducedMotion } from './useReducedMotion';

/** Unlock 0.5 s, door swing 1.2 s, then walk in while the house lights up. */
export function useOpening() {
  const phase = experience.use((s) => s.phase);

  useEffect(() => {
    if (phase !== 'opening') return;
    const reduced = prefersReducedMotion();
    const timeline = gsap
      .timeline({ onComplete: () => goTo('exploring') })
      .to(motion, { unlock: 1, duration: 0.5, ease: 'power2.inOut' }, 0)
      .to(motion, { door: 1, duration: 1.2, ease: 'power2.inOut' }, 0.5)
      .to(motion, { lights: 1, duration: 1.4, ease: 'power3.out' }, 0.9)
      .to(motion, { enter: 1, duration: 2.2, ease: 'power2.inOut' }, 1.0);
    if (reduced) timeline.progress(1);
    return () => {
      timeline.kill();
    };
  }, [phase]);
}
