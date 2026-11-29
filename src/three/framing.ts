import { content } from '../data/content';
import { SECTIONS } from '../timeline/sections';
import type { Shift } from './pose';

const WIDE = 800;
const deviceIds = new Set<string>(content.devices.map((device) => device.id));

/** Where the subject should sit so the interface of a section does not cover it. */
export function framingFor(section: number, width: number): Shift {
  const id = SECTIONS[section]?.id ?? 'intro';
  const hasPanel = id === 'intro' || deviceIds.has(id);
  // The energy dashboard sits on the right, device panels on the left.
  if (width >= WIDE) {
    if (id === 'summary') return { x: 0, y: 0.2 };
    if (id === 'cta') return { x: 0.11, y: 0 };
    return { x: hasPanel ? 0.15 : id === 'energy' ? -0.12 : 0, y: 0 };
  }
  return { x: 0, y: id === 'summary' ? 0.24 : 0.17 };
}
