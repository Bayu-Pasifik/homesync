import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { Color, Mesh, MeshStandardMaterial, PointLight, Vector3 } from 'three';
import { switchedOn } from '../../timeline/demos';
import { localProgress } from '../../timeline/sections';
import { motion } from '../../state/motion';
import { ramp } from '../../timeline/math';
import { token } from '../tokens';

const position = new Vector3();

/** Floor lamp: ramps up during its demo, then shifts from amber to a whiter mood. */
export function LampLight() {
  const light = useRef<PointLight>(null);
  const colors = useRef<{ amber: Color; white: Color } | null>(null);
  const scene = useThree((state) => state.scene);

  useFrame(() => {
    colors.current ??= { amber: new Color(token('--amber')), white: new Color(token('--bg')) };
    const level = switchedOn('lamp');
    const mood = ramp(localProgress('lamp', motion.progress), 0.62, 0.82);
    const head = scene.getObjectByName('dev_lamp_head');
    if (!head || !light.current) return;
    head.getWorldPosition(position);
    light.current.position.set(position.x, position.y - 0.28, position.z);
    light.current.color.lerpColors(colors.current.amber, colors.current.white, mood);
    light.current.intensity = level * 7;
    head.traverse((node) => {
      if (!(node instanceof Mesh)) return;
      const material = node.material as MeshStandardMaterial;
      if (!material.name.startsWith('lamp_')) return;
      material.emissive.copy(light.current!.color);
      material.emissiveIntensity = 0.05 + level * (material.name === 'lamp_bulb' ? 6 : 2.2);
    });
  });

  return <pointLight ref={light} distance={5} decay={1.6} intensity={0} />;
}
