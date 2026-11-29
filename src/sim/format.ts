import { content } from '../data/content';
import type { Metric, MetricKey } from '../data/types';
import type { Snapshot } from './types';

const { status, events } = content.ui;
const number = (value: number, digits = 0) =>
  value.toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const READERS: Record<MetricKey, (s: Snapshot) => string> = {
  lampBrightness: (s) => number(s.lampBrightness),
  lampWatt: (s) => number(s.lampWatt, 1),
  motionStatus: (s) => (s.motionActive ? status.motion : status.calm),
  motionCount: (s) => number(s.motionCount),
  temperature: (s) => number(s.temperature, 1),
  targetTemperature: (s) => number(s.targetTemperature, 1),
  cameraStatus: () => status.recording,
  lastEvent: (s) => events[s.lastEvent] ?? '',
  lockStatus: (s) => (s.locked ? status.locked : status.unlocked),
  lockBattery: (s) => number(s.lockBattery),
  speakerStatus: (s) => (s.playing ? status.playing : status.standby),
  speakerVolume: (s) => number(s.speakerVolume),
  vacuumStatus: (s) => (s.cleaning ? status.cleaning : status.docked),
  vacuumBattery: (s) => number(s.vacuumBattery),
  watt: (s) => number(s.watt),
  devicesOnline: (s) => number(s.devicesOnline),
};

export function formatMetric(metric: Metric, snapshot: Snapshot) {
  const value = READERS[metric.key](snapshot);
  if (!metric.unit) return value;
  return metric.unit === '%' ? `${value}%` : `${value} ${metric.unit}`;
}
