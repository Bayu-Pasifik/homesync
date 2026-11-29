import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import { Box3, Vector3 } from 'three';
import { content } from '../data/content';
import { anchor } from '../state/anchor';
import { experience } from '../state/experience';
import { SECTIONS } from '../timeline/sections';
import { ASSETS } from './assets';

const point = new Vector3();
const box = new Box3();

/** Projects the active device onto the screen for the leader line. */
export function AnchorTracker() {
  const { scene } = useGLTF(ASSETS.devices, ASSETS.draco);
  const nodes = useMemo(
    () => new Map(content.devices.map((device) => [device.id, scene.getObjectByName(device.node)])),
    [scene],
  );

  useFrame(({ camera, size }) => {
    const id = SECTIONS[experience.get().section]?.id;
    const node = nodes.get(id as never);
    if (!node) {
      anchor.visible = false;
      return;
    }
    box.setFromObject(node).getCenter(point).project(camera);
    anchor.x = (point.x * 0.5 + 0.5) * size.width;
    anchor.y = (0.5 - point.y * 0.5) * size.height;
    anchor.visible = point.z < 1 && Math.abs(point.x) < 0.96 && Math.abs(point.y) < 0.96;
  });

  return null;
}
