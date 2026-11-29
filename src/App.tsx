import { lazy, Suspense } from 'react';
import { Loader } from './components/Loader';
import { content } from './data/content';
import { experience } from './state/experience';
import './styles/layout.css';

const Scene = lazy(() => import('./three/Scene'));

export function App() {
  const phase = experience.use((s) => s.phase);

  return (
    <main data-phase={phase}>
      <h1 className="visually-hidden">{content.site.brand}</h1>
      <Loader />
      <div className="stage">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>
    </main>
  );
}
