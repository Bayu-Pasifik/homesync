import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { BufferAttribute, BufferGeometry, Line, LineBasicMaterial, Vector3 } from 'three';
import { token } from '../tokens';

const POINTS = 240;
const position = new Vector3();

/** The path the robot vacuum has just cleaned. */
export function Trail({ strength }: { strength: () => number }) {
  const scene = useThree((state) => state.scene);
  const line = useMemo(() => {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(POINTS * 3), 3));
    geometry.setDrawRange(0, 0);
    const material = new LineBasicMaterial({
      color: token('--accent'),
      transparent: true,
      toneMapped: false,
    });
    const object = new Line(geometry, material);
    object.frustumCulled = false;
    return object;
  }, []);
  const history = useMemo<Vector3[]>(() => [], []);

  useEffect(
    () => () => {
      line.geometry.dispose();
      line.material.dispose();
    },
    [line],
  );

  useFrame(() => {
    const robot = scene.getObjectByName('dev_vacuum');
    if (!robot) return;
    robot.getWorldPosition(position);
    const last = history[history.length - 1];
    if (!last || last.distanceTo(position) > 0.02) {
      history.push(position.clone().setY(0.035));
      if (history.length > POINTS) history.shift();
      const attribute = line.geometry.getAttribute('position') as BufferAttribute;
      history.forEach((point, i) => attribute.setXYZ(i, point.x, point.y, point.z));
      attribute.needsUpdate = true;
      line.geometry.setDrawRange(0, history.length);
    }
    const power = strength();
    line.visible = power > 0.01;
    line.material.opacity = power;
  });

  return <primitive object={line} />;
}
