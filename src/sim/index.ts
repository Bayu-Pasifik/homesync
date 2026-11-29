import { createSimulator } from './simulator';
import type { DataSource } from './types';

/** The only place to change when real data replaces the simulation. */
export const dataSource: DataSource = createSimulator();
/** Keeps the "simulated data" label on screen while the source is fake. */
export const isSimulated = true;
