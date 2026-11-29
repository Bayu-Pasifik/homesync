import { lazy, Suspense, useRef } from 'react';
import { useTour } from '../hooks/useTour';
import { CameraToast } from './CameraToast';
import { CTA } from './CTA';
import { CutFade } from './CutFade';
import { DevicePanel } from './DevicePanel';
import { EnergyHud } from './EnergyHud';
import { SimBadge } from './SimBadge';
import { Summary } from './Summary';
import { FactBreak } from './FactBreak';
import { ProgressRail } from './ProgressRail';
import { SceneBoundary } from './SceneBoundary';

const afterPaint = () =>
  new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done, 0)));
const Scene = lazy(() => afterPaint().then(() => import('../three/Scene')));

/** The pinned full screen stage: 3D scene with the floating interface on top. */
export function Stage() {
  const stage = useRef<HTMLDivElement>(null);
  useTour(stage);

  return (
    // The wrapper stays put in React's tree while ScrollTrigger re-parents the stage.
    <div className="tour">
      <div className="stage" ref={stage}>
        <div className="stage__scene" aria-hidden="true">
          <SceneBoundary>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </SceneBoundary>
        </div>
        <CutFade />
        <DevicePanel />
        <FactBreak />
        <EnergyHud />
        <CameraToast />
        <Summary />
        <CTA />
        <SimBadge />
        <ProgressRail />
      </div>
    </div>
  );
}
