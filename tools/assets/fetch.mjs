// Downloads the CC0 Poly Haven assets listed in manifest.json into assets-src/downloads.
// Usage: node tools/assets/fetch.mjs
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const out = join(root, 'assets-src', 'downloads');
const manifest = JSON.parse(readFileSync(join(here, 'manifest.json'), 'utf8'));
// Poly Haven asks API clients to send a distinctive user agent.
const headers = { 'User-Agent': 'smarthome-landing-asset-fetch/1.0' };

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

async function download(entry, target) {
  const path = resolve(target);
  if (!path.startsWith(out + sep)) throw new Error(`unsafe path ${target}`);
  if (existsSync(path)) return;
  const data = Buffer.from(await (await get(entry.url)).arrayBuffer());
  const md5 = createHash('md5').update(data).digest('hex');
  if (entry.md5 && md5 !== entry.md5) throw new Error(`checksum mismatch ${entry.url}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}

const files = async (id) => (await get(`https://api.polyhaven.com/files/${id}`)).json();

for (const [id, res] of Object.entries(manifest.hdri)) {
  const target = join(out, 'hdri', `${id}_${res}.hdr`);
  await download((await files(id)).hdri[res].hdr, target);
  mkdirSync(join(root, 'public', 'hdri'), { recursive: true });
  copyFileSync(target, join(root, 'public', 'hdri', `${id}_${res}.hdr`));
  console.log('hdri', id);
}

for (const [id, maps] of Object.entries(manifest.textures)) {
  const info = await files(id);
  for (const map of maps) {
    await download(info[map]['1k'].jpg, join(out, 'textures', id, `${map}.jpg`));
  }
  console.log('texture', id);
}

for (const id of manifest.models) {
  const { gltf } = (await files(id)).gltf['1k'];
  const dir = join(out, 'models', id);
  await download(gltf, join(dir, `${id}.gltf`));
  for (const [rel, entry] of Object.entries(gltf.include)) {
    await download(entry, join(dir, rel));
  }
  console.log('model', id);
}
console.log('done');
