import { content } from '../data/content';
import { experience, isTouring } from '../state/experience';
import { SECTIONS } from '../timeline/sections';
import './CameraToast.css';

/** The phone notification shown while the security camera is explained. */
export function CameraToast() {
  const visible = experience.use(
    (s) => isTouring(s.phase) && s.focused && SECTIONS[s.section]?.id === 'cctv',
  );

  return (
    <div className={`toast ${visible ? 'is-visible' : ''}`} role="status">
      {visible && (
        <>
          <span aria-hidden="true" />
          {content.ui.cameraAlert}
        </>
      )}
    </div>
  );
}
