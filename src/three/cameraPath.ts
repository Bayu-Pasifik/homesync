import { CatmullRomCurve3 } from 'three';
import cameraData from '../data/camera.json';
import { type Pose, toPose } from './pose';

export const LOADING = toPose(cameraData.loading);
export const READY = toPose(cameraData.ready);
const DOORWAY = toPose(cameraData.doorway);
const INTRO = toPose(cameraData.sections.intro);

const entrance = [READY, DOORWAY, INTRO];
const positions = new CatmullRomCurve3(entrance.map((pose) => pose.position));
const targets = new CatmullRomCurve3(entrance.map((pose) => pose.target));

/** Walk from the porch, through the doorway, into the living room. */
export function entrancePose(out: Pose, t: number) {
  positions.getPoint(t, out.position);
  targets.getPoint(t, out.target);
  out.fov =
    t < 0.5
      ? READY.fov + (DOORWAY.fov - READY.fov) * t * 2
      : DOORWAY.fov + (INTRO.fov - DOORWAY.fov) * (t * 2 - 1);
}
