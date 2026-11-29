import { createStore } from './store';

export type Phase = 'loading' | 'ready' | 'opening' | 'exploring' | 'summary';

/** Allowed moves; the door can only be opened once, scrolling swaps the last two. */
const TRANSITIONS: Record<Phase, readonly Phase[]> = {
  loading: ['ready'],
  ready: ['opening'],
  opening: ['exploring'],
  exploring: ['summary'],
  summary: ['exploring'],
};

export const experience = createStore({
  phase: 'loading' as Phase,
  /** The 3D scene could not be drawn. */
  failed: false,
  /** Percentage reported by the three.js loading manager. */
  assetProgress: 0,
  /** True once the core scene has rendered its first frames. */
  sceneReady: false,
  /** Index into SECTIONS of the part of the tour on screen. */
  section: 0,
  /** True while the camera is settled on the current section. */
  focused: true,
  /** True in the first half of a section, while travelling towards it. */
  approaching: true,
});

export function goTo(phase: Phase) {
  if (TRANSITIONS[experience.get().phase].includes(phase)) experience.set({ phase });
}

export const isTouring = (phase: Phase) => phase === 'exploring' || phase === 'summary';
