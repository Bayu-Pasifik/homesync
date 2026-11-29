import { seededRandom } from './random';
import type { DataSource, HouseState, Snapshot } from './types';

const HISTORY = 30;
const DEVICES = 7;

const round = (value: number, digits = 0) => Number(value.toFixed(digits));
const approach = (value: number, target: number, step: number) =>
  value + Math.max(-step, Math.min(step, target - value));

function load(state: Snapshot) {
  return (
    140 +
    state.lampWatt +
    (state.cooling ? 420 : 0) +
    (state.playing ? 12 : 0) +
    (state.cleaning ? 35 : 0)
  );
}

export function createSimulator(seed = 20261129, interval = 1000): DataSource {
  const random = seededRandom(seed);
  const jitter = (spread: number) => (random() - 0.5) * 2 * spread;
  const listeners = new Set<(snapshot: Snapshot) => void>();
  let timer: ReturnType<typeof setInterval> | undefined;
  let ticks = 0;

  let state: Snapshot = {
    lampOn: false,
    motionActive: false,
    cooling: false,
    cameraAlert: false,
    locked: true,
    playing: false,
    cleaning: false,
    temperature: 28.4,
    targetTemperature: 24,
    watt: 165,
    wattHistory: Array.from({ length: HISTORY }, () => round(165 + jitter(18))),
    lampWatt: 0,
    lampBrightness: 0,
    motionCount: 14,
    lastEvent: 0,
    lockBattery: 87,
    speakerVolume: 35,
    vacuumBattery: 92,
    devicesOnline: DEVICES,
  };

  const publish = () => listeners.forEach((listener) => listener(state));

  function tick() {
    ticks += 1;
    const brightness = approach(state.lampBrightness, state.lampOn ? 80 : 0, 40);
    const next: Snapshot = {
      ...state,
      lampBrightness: round(brightness),
      lampWatt: round(brightness * 0.12 + (brightness ? jitter(0.4) : 0), 1),
      temperature: round(
        approach(state.temperature, state.cooling ? state.targetTemperature : 28.4, 0.3) +
          jitter(0.05),
        1,
      ),
      speakerVolume: state.playing ? round(35 + jitter(2)) : 35,
      vacuumBattery:
        ticks % 9 === 0 && state.cleaning
          ? Math.max(40, state.vacuumBattery - 1)
          : state.vacuumBattery,
      lastEvent: ticks % 8 === 0 ? (state.lastEvent + 1) % 3 : state.lastEvent,
    };
    next.watt = round(load(next) + jitter(9));
    next.wattHistory = [...state.wattHistory.slice(1), next.watt];
    state = next;
    publish();
  }

  return {
    current: () => state,
    send(change: Partial<HouseState>) {
      const keys = Object.keys(change) as (keyof HouseState)[];
      if (!keys.some((key) => change[key] !== state[key])) return;
      const moved = change.motionActive && !state.motionActive;
      // Published with the next tick, so the interface updates at most once a second.
      state = { ...state, ...change, motionCount: state.motionCount + (moved ? 1 : 0) };
    },
    subscribe(listener) {
      listeners.add(listener);
      timer ??= setInterval(tick, interval);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          clearInterval(timer);
          timer = undefined;
        }
      };
    },
  };
}
