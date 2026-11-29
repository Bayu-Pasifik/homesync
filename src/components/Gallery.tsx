import { content } from '../data/content';
import { useSnapshot } from '../hooks/useSnapshot';
import { isSimulated } from '../sim';
import { selection } from '../state/selection';
import { whatsappLink } from '../utils/whatsapp';
import { GalleryCard } from './GalleryCard';
import { Metrics } from './Metrics';
import { PackageCards } from './PackageCards';
import { Sparkline } from './Sparkline';
import './Closing.css';
import './Gallery.css';

function Energy() {
  const history = useSnapshot().wattHistory;
  const { energy, ui } = content;
  return (
    <section className="gallery__block">
      <p className="eyebrow">{energy.eyebrow}</p>
      <h2>{energy.title}</h2>
      <p>{energy.text}</p>
      <Metrics metrics={energy.metrics} />
      <Sparkline values={history} label={ui.energyHistory} />
    </section>
  );
}

/** Scrolling 2D tour for browsers that cannot draw the 3D room. */
export default function Gallery() {
  const { site, ui, intro, devices, summary, cta } = content;
  const selected = selection.use((s) => s.packageId);

  return (
    <main className="gallery">
      <header className="gallery__block">
        <p className="eyebrow">{site.brand}</p>
        <h1>{intro.title}</h1>
        <p className="gallery__notice">{ui.fallbackNotice}</p>
      </header>
      {isSimulated && <p className="gallery__badge">{ui.simulationLabel}</p>}
      <GalleryCard image="intro" section={intro} eager />
      {devices.map((device) => (
        <GalleryCard key={device.id} image={device.id} section={device} />
      ))}
      <Energy />
      <section className="gallery__block">
        <p className="eyebrow">{summary.eyebrow}</p>
        <h2>{summary.title}</h2>
        <p>{summary.text}</p>
        <PackageCards />
      </section>
      <section className="gallery__block">
        <p className="eyebrow">{cta.eyebrow}</p>
        <h2>{cta.title}</h2>
        <p>{cta.text}</p>
        <a
          className="button button--whatsapp"
          href={whatsappLink(selected)}
          target="_blank"
          rel="noreferrer"
        >
          {ui.ctaButton}
        </a>
        <p className="gallery__notice">{site.contactNote}</p>
      </section>
    </main>
  );
}
