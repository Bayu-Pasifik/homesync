import { createStore } from './store';

/** Reduced motion: which section the camera shows, and the veil hiding the cut. */
export const view = createStore({
  section: 0,
  veiled: false,
});
