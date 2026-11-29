const base = import.meta.env.BASE_URL;

export const ASSETS = {
  room: `${base}models/room.glb`,
  devices: `${base}models/devices.glb`,
  lightmap: `${base}textures/lightmap.webp`,
  hdri: `${base}hdri/lebombo_1k.hdr`,
  /** Self hosted decoder, so no request leaves the site. */
  draco: `${base}draco/`,
};
