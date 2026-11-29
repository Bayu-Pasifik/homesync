import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { Group, Mesh, MeshBasicMaterial } from 'three';
import { token } from '../tokens';

interface Props {
  position: [number, number, number];
  radius: number;
  /** Rotation of the ring plane around X; -PI/2 lies flat on the floor. */
  tilt?: number;
  strength: () => number;
  speed?: number;
  /** Also draws a soft filled disc, for a detection area. */
  filled?: boolean;
}

const RINGS = 3;

/** Expanding rings used for the motion detection area and the speaker sound. */
export function Pulses({ position, radius, tilt = 0, strength, speed = 0.45, filled }: Props) {
  const group = useRef<Group>(null);
  const color = useMemo(() => token('--accent'), []);

  useFrame(({ clock }) => {
    const root = group.current;
    if (!root) return;
    const power = strength();
    root.visible = power > 0.01;
    if (!root.visible) return;
    root.children.forEach((child, i) => {
      const material = (child as Mesh).material as MeshBasicMaterial;
      if (i === RINGS) {
        material.opacity = power * 0.12;
        return;
      }
      const t = (clock.elapsedTime * speed + i / RINGS) % 1;
      child.scale.setScalar(0.15 + t * 0.85);
      material.opacity = power * (1 - t) * 0.75;
    });
  });

  return (
    <group ref={group} position={position} rotation-x={tilt} visible={false}>
      {Array.from({ length: RINGS }, (_, i) => (
        <mesh key={i}>
          <ringGeometry args={[radius * 0.96, radius, 64]} />
          <meshBasicMaterial color={color} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      {filled && (
        <mesh>
          <circleGeometry args={[radius, 64]} />
          <meshBasicMaterial color={color} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}
