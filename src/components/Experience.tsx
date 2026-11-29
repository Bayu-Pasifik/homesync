import 'lenis/dist/lenis.css';
import { useOpening } from '../hooks/useOpening';
import { useScrollLock } from '../hooks/useScrollLock';
import { content } from '../data/content';
import { experience } from '../state/experience';
import { Loader } from './Loader';
import { ScrollHint } from './ScrollHint';
import { Stage } from './Stage';

/** The full 3D tour: loader, door and the scrolled walk through the room. */
export function Experience() {
  const phase = experience.use((s) => s.phase);
  useScrollLock();
  useOpening();

  return (
    <main data-phase={phase}>
      <h1 className="visually-hidden">{content.site.brand}</h1>
      <Loader />
      <ScrollHint />
      <Stage />
    </main>
  );
}
