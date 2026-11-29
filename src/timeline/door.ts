import { experience, isTouring } from '../state/experience';
import { motion } from '../state/motion';
import { ramp } from './math';
import { localProgress } from './sections';

/** Door and lock state, both reversible because they derive from progress only. */
export function doorState() {
  if (!isTouring(experience.get().phase)) {
    return { door: motion.door, unlock: motion.unlock };
  }
  const p = motion.progress;
  const lamp = localProgress('lamp', p);
  const lock = localProgress('lock', p);
  const summary = localProgress('summary', p);
  const cta = localProgress('cta', p);

  // The door stays open after entering, then closes behind the visitor.
  const closing = ramp(lamp, 0.05, 0.4);
  const relock = ramp(lamp, 0.4, 0.55);
  // Lock demo: unlock from the phone, lock again on the way out.
  const demo = ramp(lock, 0.35, 0.6) - ramp(lock, 0.82, 0.96);
  // Final beat: open to leave, close once outside.
  const leaving = ramp(summary, 0.5, 0.85) - ramp(cta, 0.55, 0.92);

  return {
    door: Math.max(1 - closing, leaving),
    unlock: Math.max(1 - relock, demo, ramp(summary, 0.4, 0.55) - ramp(cta, 0.92, 1)),
  };
}
