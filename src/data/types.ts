export type Range = [number, number];

export type MetricKey =
  | 'lampBrightness'
  | 'lampWatt'
  | 'motionStatus'
  | 'motionCount'
  | 'temperature'
  | 'targetTemperature'
  | 'cameraStatus'
  | 'lastEvent'
  | 'lockStatus'
  | 'lockBattery'
  | 'speakerStatus'
  | 'speakerVolume'
  | 'vacuumStatus'
  | 'vacuumBattery'
  | 'watt'
  | 'devicesOnline';

export type DeviceId = 'lamp' | 'motion' | 'thermostat' | 'cctv' | 'lock' | 'speaker' | 'vacuum';

export type StatusKey =
  | 'locked'
  | 'unlocked'
  | 'motion'
  | 'calm'
  | 'recording'
  | 'playing'
  | 'standby'
  | 'cleaning'
  | 'docked';

export interface Metric {
  key: MetricKey;
  label: string;
  unit?: string;
}

export interface Section {
  range: Range;
  eyebrow: string;
  title: string;
  text: string;
}

export interface Device extends Section {
  id: DeviceId;
  /** Node name inside devices.glb. */
  node: string;
  /** Animation clip name, or null when the effect is code only. */
  clip: string | null;
  features: string[];
  metrics: Metric[];
  fact: string;
  /** False until the claims are checked against the real product. */
  verified: boolean;
}

export interface Package {
  id: string;
  name: string;
  price: string;
  text: string;
  devices: DeviceId[];
}

export interface HomeContent {
  site: {
    brand: string;
    /** Public address ending in a slash, used for social previews. */
    url: string;
    tagline: string;
    description: string;
    whatsapp: string;
    whatsappMessage: string;
    contactNote: string;
  };
  ui: {
    loading: string;
    scrollHint: string;
    openButton: string;
    simulationLabel: string;
    liveLabel: string;
    railLabel: string;
    energyHistory: string;
    cameraAlert: string;
    status: Record<StatusKey, string>;
    events: string[];
    devicesSeen: string;
    previous: string;
    next: string;
    ctaButton: string;
    backToTop: string;
    fallbackNotice: string;
  };
  intro: Section;
  devices: Device[];
  energy: Section & { metrics: Metric[] };
  summary: Section;
  cta: Section;
  packages: Package[];
  credits: string[];
}
