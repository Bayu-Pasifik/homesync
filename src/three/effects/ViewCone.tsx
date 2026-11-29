import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { ConeGeometry, DoubleSide, Mesh, MeshBasicMaterial } from 'three';
import { token } from '../tokens';

const LENGTH = 2.2;

/** Translucent field of view that pans together with the camera head. */
export function ViewCone({ strength }: { strength: () => number }) {
  const scene = useThree((state) => state.scene);
  const cone = useMemo(() => {
    const geometry = new ConeGeometry(0.75, LENGTH, 32, 1, true);
    // Apex at the lens, opening along +Z, which is "forward" for the exported head.
    geometry.rotateX(-Math.PI / 2);
    geometry.translate(0, 0, LENGTH / 2 + 0.15);
    const material = new MeshBasicMaterial({
      color: token('--accent'),
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      toneMapped: false,
    });
    return new Mesh(geometry, material);
  }, []);

  useEffect(
    () => () => {
      cone.removeFromParent();
      cone.geometry.dispose();
      cone.material.dispose();
    },
    [cone],
  );

  useFrame(() => {
    const power = strength();
    cone.visible = power > 0.01;
    cone.material.opacity = power * 0.14;
    const head = scene.getObjectByName('dev_cctv_head');
    if (head && cone.parent !== head) head.add(cone);
  });

  return null;
}
