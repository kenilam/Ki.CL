// Three
import type { Fiber, THREE } from '@/three';

// View
import type * as view from './view';

/** How much of the picture's width the glass shows at its rim, as the shader reads it. */
const SHOWN = 0.8;

const ZOOM = 1.55;

type Props = Pick<Fiber.RootState, 'gl' | 'scene'> &
  Parameters<typeof view.measure>[0] &
  ReturnType<typeof view.measure> & { picture: THREE.WebGLRenderTarget };

/** Draws the scene without the glass, from the same camera, cropped to the part the glass shows. */
const take = (props: Props) => {
  const { camera, gl, left, lens, picture, reach, scene, size, top } = props;
  const side = (2 * reach) / ZOOM / SHOWN;
  const target = gl.getRenderTarget();
  const { autoUpdate } = gl.shadowMap;

  // The shadows are the last frame's, which still have the glass's own in them.
  gl.shadowMap.autoUpdate = false;
  lens.visible = false;
  camera.setViewOffset(
    size.width,
    size.height,
    left - side / 2,
    top - side / 2,
    side,
    side
  );
  gl.setRenderTarget(picture);
  gl.clear();
  gl.render(scene, camera);
  gl.setRenderTarget(target);
  camera.clearViewOffset();
  lens.visible = true;
  gl.shadowMap.autoUpdate = autoUpdate;
};

export { take };
