import { useGLTF } from '@react-three/drei';
import { ASSETS } from './assets';

export function Devices() {
  const { scene } = useGLTF(ASSETS.devices, ASSETS.draco);
  return <primitive object={scene} />;
}
