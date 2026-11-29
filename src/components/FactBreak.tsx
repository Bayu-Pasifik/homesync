import { content } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { experience, isTouring } from '../state/experience';
import { SECTIONS } from '../timeline/sections';
import './FactBreak.css';

/** A short breather between two devices: running count plus one fact. */
export function FactBreak() {
  const index = experience.use((s) => {
    if (!isTouring(s.phase) || s.focused) return -1;
    // While approaching a device, keep showing the one just left.
    const id = SECTIONS[s.approaching ? s.section - 1 : s.section]?.id;
    return content.devices.findIndex((device) => device.id === id);
  });
  const count = useCountUp(index + 1);
  const device = content.devices[index];

  return (
    <aside className={`fact ${device ? 'is-visible' : ''}`} aria-live="polite">
      {device && (
        <>
          <p className="fact__count">
            <strong>{Math.round(count)}</strong>
            <span>
              / {content.devices.length} {content.ui.devicesSeen}
            </span>
          </p>
          <p className="fact__text">{device.fact}</p>
        </>
      )}
    </aside>
  );
}
