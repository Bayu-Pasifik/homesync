import { createStore } from './store';

export type Phase = 'loading' | 'ready' | 'opening' | 'exploring' | 'summary';

export const experience = createStore({
  phase: 'loading' as Phase,
  /** Percentage reported by the three.js loading manager. */
  assetProgress: 0,
  /** True once the core scene has rendered its first frames. */
  sceneReady: false,
});
