import { content } from '../data/content';
import type { DeviceId, Range } from '../data/types';
import { clamp01 } from './math';

export type SectionId = 'intro' | DeviceId | 'energy' | 'summary' | 'cta';

export interface TourSection {
  id: SectionId;
  title: string;
  range: Range;
}

export const SECTIONS: TourSection[] = [
  { id: 'intro', ...content.intro },
  ...content.devices,
  { id: 'energy', ...content.energy },
  { id: 'summary', ...content.summary },
  { id: 'cta', ...content.cta },
];

/** Index of the section that owns this progress value. */
export function sectionAt(progress: number) {
  const index = SECTIONS.findIndex((section) => progress < section.range[1]);
  return index === -1 ? SECTIONS.length - 1 : index;
}

/** Progress inside one section, clamped to 0..1. */
export function localProgress(id: SectionId, progress: number) {
  const section = SECTIONS.find((item) => item.id === id);
  if (!section) return 0;
  const [from, to] = section.range;
  return clamp01((progress - from) / (to - from));
}

/** Window inside a section where its interface is shown: after focus, before leaving. */
export function isFocused(id: SectionId, progress: number) {
  const local = localProgress(id, progress);
  if (id === 'intro') return local < 0.8;
  if (id === 'summary') return local > 0.1 && local < 0.8;
  if (id === 'cta') return local > 0.35;
  return local > 0.18 && local < 0.86;
}

/** Progress at which a section is fully shown; used when jumping to it. */
export function stopOf(id: SectionId) {
  const [from, to] = SECTIONS.find((item) => item.id === id)!.range;
  if (id === 'intro') return from;
  if (id === 'cta') return to;
  return from + (to - from) * 0.7;
}
