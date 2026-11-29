import { content } from '../data/content';
import { experience, isTouring } from '../state/experience';
import { selection } from '../state/selection';
import { SECTIONS } from '../timeline/sections';
import { whatsappLink } from '../utils/whatsapp';
import { PackageCards } from './PackageCards';
import './Closing.css';

export function Summary() {
  const visible = experience.use(
    (s) => isTouring(s.phase) && s.focused && SECTIONS[s.section]?.id === 'summary',
  );
  const selected = selection.use((s) => s.packageId);
  const chosen = content.packages.find((item) => item.id === selected);
  const { summary, ui } = content;

  return (
    <section className={`closing closing--summary ${visible ? 'is-visible' : ''}`} inert={!visible}>
      <header>
        <p className="eyebrow">{summary.eyebrow}</p>
        <h2>{summary.title}</h2>
        <p className="closing__text">{summary.text}</p>
      </header>
      <PackageCards />
      {chosen && <p className="closing__detail">{chosen.text}</p>}
      <a
        className="button button--whatsapp"
        href={whatsappLink(selected)}
        target="_blank"
        rel="noreferrer"
      >
        {ui.ctaButton}
      </a>
    </section>
  );
}
