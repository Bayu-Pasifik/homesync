import { useMemo } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { experience, isTouring } from '../../state/experience';
import { finale, spotlight, switchedOn } from '../../timeline/demos';
import type { SectionId } from '../../timeline/sections';
import { token } from '../tokens';
import { LampLight } from './LampLight';
import { Particles } from './Particles';
import { PARTICLES } from './particleData';
import { Pulses } from './Pulses';
import { Trail } from './Trail';
import { ViewCone } from './ViewCone';

const show = (id: SectionId) => () => Math.max(spotlight(id), finale() * 0.6);
const motionZone = show('motion');
const sound = show('speaker');
const camera = show('cctv');
const path = show('vacuum');
const cooling = () => Math.max(spotlight('thermostat') * switchedOn('thermostat'), finale() * 0.5);
const daylight = () => (isTouring(experience.get().phase) ? 0.75 : 0);

/** Cold air leaves the AC, drifting forward and down. */
function airflow([a, b, c]: [number, number, number], time: number): [number, number, number] {
  const t = (time * (0.28 + b * 0.12) + a) % 1;
  return [-2.85 + c * 0.8 + Math.sin(t * 5 + a * 9) * 0.04, 2.42 - t * t * 0.9, -2.76 + t * 0.95];
}

/** Dust floating in the sun beam below the window. */
function dust([a, b, c]: [number, number, number], time: number): [number, number, number] {
  const t = (a + time * 0.008) % 1;
  return [
    3.2 - t * 2.4 + Math.sin(time * 0.2 + b * 7) * 0.08,
    2.3 - t * 1.7 + (b - 0.5) * 0.6,
    -1.4 + c * 2.2 + Math.cos(time * 0.17 + a * 11) * 0.07,
  ];
}

export function Effects() {
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const budget = mobile ? PARTICLES.mobile : PARTICLES.desktop;
  const colors = useMemo(() => ({ air: token('--accent'), dust: token('--amber') }), []);

  return (
    <>
      <LampLight />
      <ViewCone strength={camera} />
      <Trail strength={path} />
      {!reduced && (
        <>
          <Pulses
            position={[-2.35, 0.035, 1.55]}
            radius={1.05}
            tilt={-Math.PI / 2}
            strength={motionZone}
            filled
          />
          <Pulses position={[-0.95, 0.82, -2.68]} radius={0.42} strength={sound} speed={0.7} />
          <Particles
            count={budget.air}
            color={colors.air}
            size={0.09}
            place={airflow}
            strength={cooling}
          />
          <Particles
            count={budget.dust}
            color={colors.dust}
            size={0.028}
            place={dust}
            strength={daylight}
            glow
          />
        </>
      )}
    </>
  );
}
