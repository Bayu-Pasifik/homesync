// Prints size, triangle count, animations and textures of GLB files.
// Usage: node tools/assets/inspect-glb.mjs public/models/*.glb
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'public/models';
const paths = process.argv.length > 2
  ? process.argv.slice(2)
  : readdirSync(dir).filter((f) => f.endsWith('.glb')).map((f) => join(dir, f));

let totalBytes = 0;
let totalTriangles = 0;
for (const path of paths) {
  const data = readFileSync(path);
  const gltf = JSON.parse(data.subarray(20, 20 + data.readUInt32LE(12)).toString('utf8'));
  // Count every node instance, because shared meshes are drawn once per node.
  const triangles = (gltf.nodes ?? []).reduce((sum, node) => {
    if (node.mesh === undefined) return sum;
    return sum + gltf.meshes[node.mesh].primitives.reduce(
      (s, p) => s + gltf.accessors[p.indices].count / 3, 0);
  }, 0);
  const imageBytes = (gltf.images ?? []).reduce(
    (s, i) => s + gltf.bufferViews[i.bufferView].byteLength, 0);
  totalBytes += data.length;
  totalTriangles += triangles;
  console.log(`${path}: ${(data.length / 1e6).toFixed(2)} MB (textures ${(imageBytes / 1e6).toFixed(2)} MB), `
    + `${triangles} triangles, ${(gltf.materials ?? []).length} materials`);
  for (const a of gltf.animations ?? []) {
    const nodes = [...new Set(a.channels.map((c) => gltf.nodes[c.target.node].name))];
    const end = Math.max(...a.samplers.map((s) => gltf.accessors[s.input].max[0]));
    console.log(`  clip ${a.name}: ${end.toFixed(2)} s -> ${nodes.join(', ')}`);
  }
}
console.log(`total: ${(totalBytes / 1e6).toFixed(2)} MB, ${totalTriangles} triangles`);
