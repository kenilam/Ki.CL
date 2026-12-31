// Three
import { THREE, type Fiber } from '@/three';

// Constants
import { LENS } from '@/views/blog/analytics-in-bigquery/home/scene/constants';

type Props = {
  camera: THREE.PerspectiveCamera;
  lens: THREE.Object3D;
  size: Pick<Fiber.RootState['size'], 'height' | 'width'>;
};

/** Where the glass is on the screen, and how far it reaches from its middle, in CSS pixels. */
const measure = ({ camera, lens, size }: Props) => {
  lens.updateWorldMatrix(true, false);

  const at = lens.getWorldPosition(new THREE.Vector3());
  const scale = lens.getWorldScale(new THREE.Vector3()).x;
  const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const reach =
    (LENS.radius * scale * size.height) /
    (2 * (camera.position.z - at.z) * slope);
  const { x, y } = at.project(camera);

  return {
    left: ((x + 1) / 2) * size.width,
    reach,
    top: ((1 - y) / 2) * size.height,
  };
};

export { measure };
