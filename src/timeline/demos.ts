import { experience, isTouring } from '../state/experience';
import { motion } from '../state/motion';
import { ramp } from './math';
import { localProgress, type SectionId } from './sections';

/** Rises during the demo moment of a section and stays up afterwards. */
export function switchedOn(id: SectionId) {
  if (!isTouring(experience.get().phase)) return 0;
  return ramp(localProgress(id, motion.progress), 0.25, 0.7);
}

/** Rises while a section is shown and falls again when the camera leaves. */
export function spotlight(id: SectionId) {
  if (!isTouring(experience.get().phase)) return 0;
  const local = localProgress(id, motion.progress);
  return ramp(local, 0.15, 0.35) - ramp(local, 0.8, 0.95);
}

/** Everything performs together in the summary. */
export function finale() {
  if (!isTouring(experience.get().phase)) return 0;
  const local = localProgress('summary', motion.progress);
  return ramp(local, 0, 0.2) - ramp(localProgress('cta', motion.progress), 0.2, 0.5);
}

/** Curtains open while the house wakes up. */
export function curtains() {
  return isTouring(experience.get().phase) ? 1 : motion.lights;
}
