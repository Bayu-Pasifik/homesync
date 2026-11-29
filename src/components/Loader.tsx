import { useEffect, useState } from 'react';
import { content } from '../data/content';
import { useLoadingPercent } from '../hooks/useLoadingPercent';
import { experience } from '../state/experience';
import './Loader.css';

/** Positions measured by tools/blender/render_loader.py, in percent of the image. */
const READER = { x: 50, y: 72.4, ring: 8.6 };
const LED = { x: 50, y: 22.4 };
const RING_LENGTH = 2 * Math.PI * READER.ring;
const HOLD_FULL = 350;
const EXIT = 900;

export function Loader() {
  const percent = useLoadingPercent();
  const leaving = experience.use((s) => s.phase !== 'loading');
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (percent < 100) return;
    const timer = setTimeout(() => experience.set({ phase: 'ready' }), HOLD_FULL);
    return () => clearTimeout(timer);
  }, [percent]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setGone(true), EXIT);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (gone) return null;
  const ledState = percent >= 100 ? 'is-solid' : percent >= 85 ? 'is-blinking' : '';

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`}>
      <div className="loader__lock">
        <img
          src={`${import.meta.env.BASE_URL}images/loader-lock.webp`}
          alt=""
          width={720}
          height={720}
          fetchPriority="high"
        />
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className="loader__track" cx={READER.x} cy={READER.y} r={READER.ring} />
          <circle
            className="loader__ring"
            cx={READER.x}
            cy={READER.y}
            r={READER.ring}
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH * (1 - percent / 100)}
            transform={`rotate(-90 ${READER.x} ${READER.y})`}
          />
          <circle className={`loader__led ${ledState}`} cx={LED.x} cy={LED.y} r={1.5} />
        </svg>
      </div>
      <p className="loader__text" role="status">
        {content.ui.loading}
      </p>
      <p
        className="loader__percent"
        role="progressbar"
        aria-label={content.ui.loading}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        {percent}%
      </p>
    </div>
  );
}
