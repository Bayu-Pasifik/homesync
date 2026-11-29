import { useFrame } from '@react-three/fiber';
import { Box3, Object3D, Vector3 } from 'three';
import { content } from '../data/content';
import { anchor } from '../state/anchor';
import { experience } from '../state/experience';
import { SECTIONS } from '../timeline/sections';

const point = new Vector3();
const box = new Box3();
/** Tall devices point at their recognisable part instead of the whole body. */
const nodeNames = new Map<string, string>(
  content.devices.map((d) => [d.id, d.id === 'lamp' ? 'dev_lamp_head' : d.node]),
);

/** Projects the active device onto the screen for the leader line. */
export function AnchorTracker() {
  useFrame(({ camera, scene, size }) => {
    const id = SECTIONS[experience.get().section]?.id ?? '';
    const node: Object3D | undefined = scene.getObjectByName(nodeNames.get(id) ?? '');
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
