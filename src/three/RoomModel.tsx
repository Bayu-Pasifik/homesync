import { useGLTF, useTexture } from '@react-three/drei';
import { useLayoutEffect } from 'react';
import { Material, Mesh, MeshStandardMaterial, SRGBColorSpace } from 'three';
import lightmapMeta from '../data/lightmap.json';
import { ASSETS } from './assets';
import { bakedMaterial } from './lightmap';

export function RoomModel() {
  const { scene } = useGLTF(ASSETS.room, ASSETS.draco);
  const lightMap = useTexture(ASSETS.lightmap);

  useLayoutEffect(() => {
    lightMap.colorSpace = SRGBColorSpace;
    lightMap.flipY = false;
    lightMap.channel = 1;
    lightMap.needsUpdate = true;
    const baked = new Map<Material, MeshStandardMaterial>();
    const originals: [Mesh, Material | Material[]][] = [];

    scene.traverse((node) => {
      if (!(node instanceof Mesh)) return;
      // Multi material objects load as a group, so the flag may sit on the parent.
      const flagged = node.userData.lightmap ?? node.parent?.userData.lightmap;
      const source = node.material;
      if (!flagged || !(source instanceof MeshStandardMaterial)) return;
      let material = baked.get(source);
      if (!material) {
        material = bakedMaterial(source, lightMap, lightmapMeta.intensity);
        baked.set(source, material);
      }
      originals.push([node, source]);
      node.material = material;
    });

    return () => {
      originals.forEach(([mesh, material]) => (mesh.material = material));
      baked.forEach((material) => material.dispose());
    };
  }, [scene, lightMap]);

  return <primitive object={scene} />;
}
