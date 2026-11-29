import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { Mesh, Texture } from 'three';

const nextFrame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));

/**
 * Uploads textures a few per frame and compiles shaders in parallel before the first
 * render, so the page never freezes in one long task. Mount beside the core assets.
 */
export function Warmup() {
  const { gl, scene, camera, setFrameloop } = useThree();

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const textures = new Set<Texture>();
      scene.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        for (const material of [node.material].flat()) {
          for (const value of Object.values(material)) {
            if (value instanceof Texture && value.image) textures.add(value);
          }
        }
      });
      let count = 0;
      for (const texture of textures) {
        if (cancelled) return;
        gl.initTexture(texture);
        count += 1;
        if (count % 2 === 0) await nextFrame();
      }
      await gl.compileAsync(scene, camera);
    };
    // A failed warm up only costs smoothness, so rendering starts either way.
    run()
      .catch(() => undefined)
      .then(() => !cancelled && setFrameloop('always'));
    return () => {
      cancelled = true;
    };
  }, [gl, scene, camera, setFrameloop]);

  return null;
}
