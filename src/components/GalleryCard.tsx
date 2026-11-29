import type { Device, Section } from '../data/types';
import { Metrics } from './Metrics';

interface Props {
  image: string;
  section: Section | Device;
  eager?: boolean;
}

export function GalleryCard({ image, section, eager }: Props) {
  const device = 'features' in section ? section : undefined;

  return (
    <article className="gallery__card">
      <img
        src={`${import.meta.env.BASE_URL}images/gallery/${image}.webp`}
        alt={section.title}
        width={960}
        height={640}
        loading={eager ? 'eager' : 'lazy'}
      />
      <div className="gallery__copy">
        <p className="eyebrow">{section.eyebrow}</p>
        <h2>{section.title}</h2>
        <p>{section.text}</p>
        {device && (
          <>
            <Metrics metrics={device.metrics} />
            <ul>
              {device.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}
