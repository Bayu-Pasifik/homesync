import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { AdditiveBlending, BufferAttribute, BufferGeometry, NormalBlending, Points } from 'three';
import { PointsMaterial } from 'three';
import { seededRandom } from '../../sim/random';
import { dotTexture } from './particleData';

type Place = (random: [number, number, number], time: number) => [number, number, number];

interface Props {
  count: number;
  color: string;
  size: number;
  /** Position of one particle at a given time. */
  place: Place;
  strength: () => number;
  glow?: boolean;
}

export function Particles({ count, color, size, place, strength, glow }: Props) {
  const points = useRef<Points>(null);
  const { geometry, material, randoms } = useMemo(() => {
    const random = seededRandom(count * 31);
    const buffer = new BufferGeometry();
    buffer.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3));
    return {
      geometry: buffer,
      material: new PointsMaterial({
        color,
        size,
        map: dotTexture(),
        transparent: true,
        depthWrite: false,
        blending: glow ? AdditiveBlending : NormalBlending,
      }),
      randoms: Array.from(
        { length: count },
        () => [random(), random(), random()] as [number, number, number],
      ),
    };
  }, [count, color, size, glow]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.map?.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ clock }) => {
    if (!points.current) return;
    const power = strength();
    points.current.visible = power > 0.01;
    if (!points.current.visible) return;
    material.opacity = power;
    const attribute = geometry.getAttribute('position') as BufferAttribute;
    randoms.forEach((random, i) => attribute.setXYZ(i, ...place(random, clock.elapsedTime)));
    attribute.needsUpdate = true;
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}
