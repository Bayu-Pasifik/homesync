// Collects the licence notices of everything shipped to the browser into public/licenses.txt.
// Usage: node tools/assets/licenses.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const modules = join(root, 'node_modules');
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

const seen = new Set();
const queue = Object.keys(read(join(root, 'package.json')).dependencies);
const notices = [];

while (queue.length) {
  const name = queue.shift();
  const dir = join(modules, name);
  if (seen.has(name) || name.startsWith('@types/') || !existsSync(join(dir, 'package.json'))) continue;
  seen.add(name);
  const info = read(join(dir, 'package.json'));
  queue.push(...Object.keys(info.dependencies ?? {}));
  const file = readdirSync(dir).find((entry) => /^licen[cs]e/i.test(entry));
  const text = file ? readFileSync(join(dir, file), 'utf8').trim() : '';
  const holder = typeof info.license === 'string' ? info.license : 'see package';
  notices.push({ name, version: info.version, holder, text });
}

notices.sort((a, b) => a.name.localeCompare(b.name));
const body = notices
  .map((n) => `${n.name} ${n.version} (${n.holder})\n${n.text}`.trim())
  .join('\n\n----------\n\n');
const extra = [
  'Draco decoder (public/draco): Google, Apache License 2.0, https://github.com/google/draco',
  'Fonts: Manrope, Inter, JetBrains Mono, SIL Open Font License 1.1, served by Google Fonts',
  '3D assets: Poly Haven (https://polyhaven.com), CC0',
].join('\n');

writeFileSync(join(root, 'public', 'licenses.txt'), `${extra}\n\n----------\n\n${body}\n`);
console.log(`licenses.txt: ${notices.length} packages`);
