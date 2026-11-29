import { lazy, Suspense } from 'react';
import { Loader } from './components/Loader';
import { content } from './data/content';
import './styles/layout.css';

const Scene = lazy(() => import('./three/Scene'));

export function App() {
  return (
    <main>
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
