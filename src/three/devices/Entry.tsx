import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import { Color, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import render from '../../data/render.json';
import { experience, isTouring } from '../../state/experience';
import { motion } from '../../state/motion';
import { doorState } from '../../timeline/door';
import { ASSETS } from '../assets';
import { token } from '../tokens';
import { useScrubbedClip } from '../useScrubbedClip';

/** Front door, smart lock LED, the light leaking around the door and the exposure lift. */
export function Entry() {
  const { scene, animations } = useGLTF(ASSETS.entry, ASSETS.draco);
  useScrubbedClip(scene, animations, 'lock_unlock', () => doorState().unlock);
  useScrubbedClip(scene, animations, 'door_open', () => doorState().door);

  const gl = useThree((state) => state.gl);
  const parts = useMemo(() => {
    const led = scene.getObjectByName('dev_lock_led') as Mesh | undefined;
    return {
      led: led?.material as MeshStandardMaterial | undefined,
      glow: scene.getObjectByName('dev_door_glow'),
      locked: new Color(token('--accent')),
      open: new Color(token('--sage')),
    };
  }, [scene]);

  useFrame(() => {
    const { door, unlock } = doorState();
    const color = unlock > 0.5 ? parts.open : parts.locked;
    parts.led?.color.copy(color);
    parts.led?.emissive.copy(color);
    if (parts.glow) parts.glow.visible = door < 0.02;
    // The house "wakes up": exposure rises while the visitor walks in.
    const lights = isTouring(experience.get().phase) ? 1 : motion.lights;
    gl.toneMappingExposure = MathUtils.lerp(render.porchExposure, render.exposure, lights);
  });

  return <primitive object={scene} />;
}
