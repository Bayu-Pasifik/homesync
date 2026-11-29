import { MathUtils, PerspectiveCamera, Vector3 } from 'three';

export interface Pose {
  position: Vector3;
  target: Vector3;
  fov: number;
}

export interface PoseData {
  position: number[];
  target: number[];
  fov: number;
}

export const createPose = (): Pose => ({
  position: new Vector3(),
  target: new Vector3(),
  fov: 50,
});

export const toPose = (data: PoseData): Pose => ({
  position: new Vector3().fromArray(data.position),
  target: new Vector3().fromArray(data.target),
  fov: data.fov,
});

export function copyPose(out: Pose, from: Pose) {
  out.position.copy(from.position);
  out.target.copy(from.target);
  out.fov = from.fov;
}

export function mixPose(out: Pose, a: Pose, b: Pose, t: number) {
  out.position.lerpVectors(a.position, b.position, t);
  out.target.lerpVectors(a.target, b.target, t);
  out.fov = MathUtils.lerp(a.fov, b.fov, t);
}

/** The poses were framed for 16:9; widen the lens on narrower screens. */
const REFERENCE_ASPECT = 1.5;
const MAX_FOV = 86;

export interface Shift {
  /** Share of the screen the subject moves right, to clear a side panel. */
  x: number;
  /** Share of the screen the subject moves up, to clear a bottom sheet. */
  y: number;
}

export function applyPose(
  camera: PerspectiveCamera,
  pose: Pose,
  shift: Shift,
  size: { width: number; height: number },
) {
  const narrow = Math.max(1, REFERENCE_ASPECT / camera.aspect) ** 0.65;
  const half = Math.tan(MathUtils.degToRad(pose.fov) / 2) * narrow;
  camera.fov = Math.min(MAX_FOV, MathUtils.radToDeg(Math.atan(half)) * 2);
  camera.position.copy(pose.position);
  camera.lookAt(pose.target);
  const { width, height } = size;
  // setViewOffset also updates the projection matrix.
  camera.setViewOffset(width, height, -shift.x * width, shift.y * height, width, height);
}
