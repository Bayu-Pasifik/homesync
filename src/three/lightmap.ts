import { MeshStandardMaterial, ShaderChunk, Texture } from 'three';
import render from '../data/render.json';

/** Baked surfaces already hold their diffuse light, so skip the HDRI diffuse term. */
const BAKED_CHUNK = ShaderChunk.lights_fragment_maps.replace(
  'iblIrradiance += getIBLIrradiance( geometryNormal );',
  '',
);

export function bakedMaterial(source: MeshStandardMaterial, lightMap: Texture, intensity: number) {
  const material = source.clone();
  material.lightMap = lightMap;
  material.lightMapIntensity = intensity * render.lightmapBoost;
  material.envMapIntensity = render.bakedSpecularIntensity;
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_maps>',
      BAKED_CHUNK,
    );
  };
  material.customProgramCacheKey = () => 'baked';
  return material;
}
