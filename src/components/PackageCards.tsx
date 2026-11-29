import { content } from '../data/content';
import type { DeviceId } from '../data/types';
import { selection } from '../state/selection';
import './PackageCards.css';

const deviceName = (id: DeviceId) => content.devices.find((device) => device.id === id)?.eyebrow;

export function PackageCards() {
  const selected = selection.use((s) => s.packageId);

  return (
    <div className="packages" role="radiogroup" aria-label={content.summary.title}>
      {content.packages.map((item) => (
        <label key={item.id} className="package">
          <input
            type="radio"
            name="package"
            value={item.id}
            checked={item.id === selected}
            onChange={() => selection.set({ packageId: item.id })}
          />
          <span className="package__name">{item.name}</span>
          <span className="package__price">{item.price}</span>
          <span className="package__text">{item.text}</span>
          <span className="package__devices">{item.devices.map(deviceName).join(' · ')}</span>
        </label>
      ))}
    </div>
  );
}
