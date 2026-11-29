import type { HouseState } from '../sim/types';
import { finale, spotlight, switchedOn } from './demos';
import { doorState } from './door';

/** Translates the scroll position into what each device is doing. */
export function houseState(): HouseState {
  const active = (value: number) => value > 0.5;
  const together = active(finale());
  return {
    lampOn: active(switchedOn('lamp')),
    motionActive: active(spotlight('motion')) || together,
    cooling: active(switchedOn('thermostat')),
    cameraAlert: active(spotlight('cctv')),
    locked: !active(doorState().unlock),
    playing: active(spotlight('speaker')) || together,
    cleaning: active(spotlight('vacuum')) || together,
  };
}
