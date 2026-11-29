/** What the house is doing; the tour reports this like commands to a real hub. */
export interface HouseState {
  lampOn: boolean;
  motionActive: boolean;
  cooling: boolean;
  cameraAlert: boolean;
  locked: boolean;
  playing: boolean;
  cleaning: boolean;
}

export interface Snapshot extends HouseState {
  temperature: number;
  targetTemperature: number;
  watt: number;
  wattHistory: number[];
  lampWatt: number;
  lampBrightness: number;
  motionCount: number;
  /** Index into the event list in the content file. */
  lastEvent: number;
  lockBattery: number;
  speakerVolume: number;
  vacuumBattery: number;
  devicesOnline: number;
}

/** Swap the simulator for an API or MQTT-over-WebSocket client behind this. */
export interface DataSource {
  subscribe(listener: (snapshot: Snapshot) => void): () => void;
  send(state: Partial<HouseState>): void;
  current(): Snapshot;
}
