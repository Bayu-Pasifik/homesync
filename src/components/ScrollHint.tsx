import { content } from '../data/content';
import { experience, goTo } from '../state/experience';
import './ScrollHint.css';

export function ScrollHint() {
  const visible = experience.use((s) => s.phase === 'ready');
  if (!visible) return null;

  return (
    <div className="scroll-hint">
      <svg className="scroll-hint__icon" viewBox="0 0 24 40" aria-hidden="true">
        <circle cx="12" cy="9" r="6" />
        <path d="M12 15v9M12 20h4M12 28v8M7.5 32l4.5 5 4.5-5" />
      </svg>
      <p className="scroll-hint__text">{content.ui.scrollHint}</p>
      <button type="button" className="button button--ghost" onClick={() => goTo('opening')}>
        {content.ui.openButton}
      </button>
    </div>
  );
}
