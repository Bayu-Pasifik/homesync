import { lazy, Suspense, useState } from 'react';
import { Experience } from './components/Experience';
import { experience } from './state/experience';
import { canRender3D } from './utils/webgl';
import './styles/layout.css';

const Gallery = lazy(() => import('./components/Gallery'));

export function App() {
  const [supported] = useState(canRender3D);
  const failed = experience.use((s) => s.failed);

  if (supported && !failed) return <Experience />;
  return (
    <Suspense fallback={null}>
      <Gallery />
    </Suspense>
  );
}
