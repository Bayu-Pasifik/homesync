import 'lenis/dist/lenis.css';
import { Loader } from './components/Loader';
import { ScrollHint } from './components/ScrollHint';
import { Stage } from './components/Stage';
import { content } from './data/content';
import { useOpening } from './hooks/useOpening';
import { useScrollLock } from './hooks/useScrollLock';
import { experience } from './state/experience';
import './styles/layout.css';

export function App() {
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
