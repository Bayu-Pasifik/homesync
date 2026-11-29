import { content } from '../data/content';
import { isSimulated } from '../sim';
import { experience, isTouring } from '../state/experience';
import './SimBadge.css';

/** Honesty label: visible as long as any number on screen is simulated. */
export function SimBadge() {
  const visible = experience.use((s) => isTouring(s.phase));
  if (!isSimulated || !visible) return null;
  return <p className="sim-badge">{content.ui.simulationLabel}</p>;
}
