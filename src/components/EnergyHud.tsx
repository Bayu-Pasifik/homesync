import { content } from '../data/content';
import { useSnapshot } from '../hooks/useSnapshot';
import { experience, isTouring } from '../state/experience';
import { SECTIONS } from '../timeline/sections';
import { Metrics } from './Metrics';
import { Sparkline } from './Sparkline';
import './EnergyHud.css';

function HudBody() {
  const history = useSnapshot().wattHistory;
  const { energy, ui } = content;

  return (
    <>
      <header className="hud__header">
        <div>
          <p className="eyebrow">{energy.eyebrow}</p>
          <h2>{energy.title}</h2>
        </div>
        <p className="hud__live">
          <span aria-hidden="true" />
          {ui.liveLabel}
        </p>
      </header>
      <p className="hud__text">{energy.text}</p>
      <Metrics metrics={energy.metrics} />
      <Sparkline values={history} label={ui.energyHistory} />
    </>
  );
}

export function EnergyHud() {
  const visible = experience.use(
    (s) => isTouring(s.phase) && s.focused && SECTIONS[s.section]?.id === 'energy',
  );

  return (
    <section className={`hud ${visible ? 'is-visible' : ''}`} inert={!visible}>
      {visible && <HudBody />}
    </section>
  );
}
