import { content } from '../data/content';
import { jumpToProgress } from '../hooks/useTour';
import { experience, isTouring } from '../state/experience';
import { selection } from '../state/selection';
import { SECTIONS } from '../timeline/sections';
import { whatsappLink } from '../utils/whatsapp';
import './Closing.css';

export function CTA() {
  const visible = experience.use(
    (s) => isTouring(s.phase) && s.focused && SECTIONS[s.section]?.id === 'cta',
  );
  const selected = selection.use((s) => s.packageId);
  const { cta, site, ui } = content;

  return (
    <section className={`closing closing--cta ${visible ? 'is-visible' : ''}`} inert={!visible}>
      <header>
        <p className="eyebrow">{cta.eyebrow}</p>
        <h2>{cta.title}</h2>
        <p className="closing__text">{cta.text}</p>
      </header>
      <a
        className="button button--whatsapp"
        href={whatsappLink(selected)}
        target="_blank"
        rel="noreferrer"
      >
        {ui.ctaButton}
      </a>
      <button type="button" className="button button--ghost" onClick={() => jumpToProgress(0)}>
        {ui.backToTop}
      </button>
      <p className="closing__note">{site.contactNote}</p>
    </section>
  );
}
