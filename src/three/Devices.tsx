import { useGLTF } from '@react-three/drei';
import { ASSETS } from './assets';
import { Entry } from './devices/Entry';

export function Devices() {
  const { scene, animations } = useGLTF(ASSETS.devices, ASSETS.draco);
  return (
    <>
      <primitive object={scene} />
      <Entry scene={scene} animations={animations} />
    </>
  );
}
