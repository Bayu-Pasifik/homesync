const base = import.meta.env.BASE_URL;

export const ASSETS = {
  room: `${base}models/room.glb`,
  /** Front door and smart lock: needed before the visitor can start. */
  entry: `${base}models/entry.glb`,
  /** Everything else, loaded in the background. */
  devices: `${base}models/devices.glb`,
  lightmap: `${base}textures/lightmap.webp`,
  hdri: `${base}hdri/lebombo_512.hdr`,
  /** Self hosted decoder, so no request leaves the site. */
  draco: `${base}draco/`,
};
