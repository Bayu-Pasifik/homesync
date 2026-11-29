import { content } from '../data/content';
import { jumpToProgress } from '../hooks/useTour';
import { experience, isTouring } from '../state/experience';
import { SECTIONS, stopOf } from '../timeline/sections';
import './ProgressRail.css';

const go = (index: number) => jumpToProgress(stopOf(SECTIONS[index]!.id));

/** Dots on wide screens, a previous and next stepper on phones. */
export function ProgressRail() {
  const active = experience.use((s) => s.section);
  const visible = experience.use((s) => isTouring(s.phase));
  if (!visible) return null;

  return (
    <nav className="rail" aria-label={content.ui.railLabel}>
      <ol className="rail__dots">
        {SECTIONS.map((section, index) => (
          <li key={section.id}>
            <button
              type="button"
              aria-current={index === active ? 'step' : undefined}
              onClick={() => go(index)}
            >
              <span className="rail__label">{section.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="rail__stepper">
        <button
          type="button"
          aria-label={content.ui.previous}
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          ‹
        </button>
        <p aria-live="polite">
          <strong>
            {active + 1}/{SECTIONS.length}
          </strong>
          <span>{SECTIONS[active]!.title}</span>
        </p>
        <button
          type="button"
          aria-label={content.ui.next}
          disabled={active === SECTIONS.length - 1}
          onClick={() => go(active + 1)}
        >
          ›
        </button>
      </div>
    </nav>
  );
}
