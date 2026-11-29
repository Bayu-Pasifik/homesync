import { useRef } from 'react';
import { content } from '../data/content';
import type { Device, Section } from '../data/types';
import { experience, isTouring } from '../state/experience';
import { SECTIONS, type SectionId } from '../timeline/sections';
import { LeaderLine } from './LeaderLine';
import { Metrics } from './Metrics';
import './DevicePanel.css';

/** Sections explained by this panel; the others bring their own interface. */
function copyFor(id: SectionId): Section | Device | undefined {
  if (id === 'intro') return content.intro;
  return content.devices.find((device) => device.id === id);
}

export function DevicePanel() {
  const index = experience.use((s) => s.section);
  const open = experience.use((s) => isTouring(s.phase) && s.focused);
  const card = useRef<HTMLElement>(null);
  const copy = copyFor(SECTIONS[index]!.id);
  const device = copy && 'features' in copy ? copy : undefined;
  const visible = open && Boolean(copy);

  return (
    <>
      <LeaderLine panel={card} visible={visible && Boolean(device)} />
      <article
        ref={card}
        className={`panel ${visible ? 'is-visible' : ''}`}
        aria-live="polite"
        inert={!visible}
      >
        {copy && (
          // The key restarts the stagger when the device changes.
          <div className="panel__body" key={copy.title}>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="panel__title">{copy.title}</h2>
            <p className="panel__text">{copy.text}</p>
            {device && visible && <Metrics metrics={device.metrics} />}
            {device && (
              <ul className="panel__features">
                {device.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </article>
    </>
  );
}
