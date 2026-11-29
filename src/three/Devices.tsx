import { useGLTF } from '@react-three/drei';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { curtains, switchedOn } from '../timeline/demos';
import { ASSETS } from './assets';
import { useAmbientClips } from './useAmbientClips';
import { useScrubbedClip } from './useScrubbedClip';

const LOOPS = ['cctv_pan_loop', 'speaker_pulse_loop', 'vacuum_loop'] as const;

export function Devices() {
  const { scene, animations } = useGLTF(ASSETS.devices, ASSETS.draco);
  const reduced = useReducedMotion();

  // Scrubbed by scroll, so they play backwards too.
  useScrubbedClip(scene, animations, 'lamp_on_01', () => switchedOn('lamp'));
  useScrubbedClip(scene, animations, 'thermostat_dial', () => switchedOn('thermostat'));
  useScrubbedClip(scene, animations, 'curtain_open', curtains);
  useAmbientClips(scene, animations, LOOPS, !reduced);

  return <primitive object={scene} />;
}
