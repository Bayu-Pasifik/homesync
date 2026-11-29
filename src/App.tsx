import { lazy, Suspense } from 'react';
import { Loader } from './components/Loader';
import { ScrollHint } from './components/ScrollHint';
import { content } from './data/content';
import { useScrollLock } from './hooks/useScrollLock';
import { experience } from './state/experience';
import './styles/layout.css';
import 'lenis/dist/lenis.css';

const Scene = lazy(() => import('./three/Scene'));

export function App() {
  const phase = experience.use((s) => s.phase);
  useScrollLock();

  return (
    <main data-phase={phase}>
      <h1 className="visually-hidden">{content.site.brand}</h1>
      <Loader />
      <ScrollHint />
      <div className="stage">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>
    </main>
  );
}
