import { CatmullRomCurve3, MathUtils } from 'three';
import cameraData from '../data/camera.json';
import { ramp } from '../timeline/math';
import { SECTIONS, type SectionId } from '../timeline/sections';
import { type Pose, type PoseData, toPose } from './pose';

export const LOADING = toPose(cameraData.loading);
export const READY = toPose(cameraData.ready);

function route(data: PoseData[]) {
  const poses = data.map(toPose);
  const positions = new CatmullRomCurve3(poses.map((pose) => pose.position));
  const targets = new CatmullRomCurve3(poses.map((pose) => pose.target));
  const last = poses.length - 1;

  /** `at` is a fractional control point index. */
  return (out: Pose, at: number) => {
    const index = Math.min(last - 1, Math.max(0, Math.floor(at)));
    positions.getPoint(at / last, out.position);
    targets.getPoint(at / last, out.target);
    out.fov = MathUtils.lerp(poses[index]!.fov, poses[index + 1]!.fov, at - index);
  };
}

const sections = cameraData.sections as Record<SectionId, PoseData>;
const entrance = route([cameraData.ready, cameraData.doorway, sections.intro]);

/** Walk from the porch, through the doorway, into the living room. */
export function entrancePose(out: Pose, t: number) {
  entrance(out, t * 2);
}

// Leaving needs two extra waypoints so the camera passes through the doorway.
const tourData: PoseData[] = [];
const stopIndex = SECTIONS.map(({ id }) => {
  if (id === 'cta') tourData.push(cameraData.exit, cameraData.doorway);
  tourData.push(sections[id]);
  return tourData.length - 1;
});
const tour = route(tourData);

/** Share of each section during which the camera stays at its stop. */
export const HOLD_FROM = 0.3;
export const HOLD_TO = 0.78;
/** Gentle push towards the subject while holding, as a share of the distance. */
const DRIFT = 0.05;

const holds = SECTIONS.map(({ range: [from, to] }, i) => ({
  from: i === 0 ? from : from + (to - from) * HOLD_FROM,
  to: i === SECTIONS.length - 1 ? to : from + (to - from) * HOLD_TO,
}));

export function tourPose(out: Pose, progress: number) {
  const next = holds.findIndex((hold) => progress <= hold.to);
  const i = next === -1 ? holds.length - 1 : next;
  const hold = holds[i]!;

  if (progress >= hold.from || i === 0) {
    tour(out, stopIndex[i]!);
    out.position.lerp(out.target, DRIFT * ramp(progress, hold.from, hold.to));
    return;
  }
  const previous = holds[i - 1]!;
  const t = ramp(progress, previous.to, hold.from);
  tour(out, MathUtils.lerp(stopIndex[i - 1]!, stopIndex[i]!, t));
  // Releases the previous drift while travelling, so nothing jumps.
  out.position.lerp(out.target, DRIFT * (1 - t));
}
