/** Per frame values. Mutated directly so scrolling never re-renders React. */
export const motion = {
  /** Scrubbed tour progress, 0..1. */
  progress: 0,
  /** Opening sequence tracks, each 0..1. */
  unlock: 0,
  door: 0,
  enter: 0,
  lights: 0,
};
