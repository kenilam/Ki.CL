import { useCallback, useRef } from 'react';

// Three
import { Drei, Fiber, THREE } from '@/three';

// Glass
import * as picture from './picture';
import * as shader from './shader';
import * as view from './view';

const PIXELS = 768;

/** After every part has moved, and before the effects draw the frame. */
const PRIORITY = 0.5;

/** Draws what is behind the glass into a picture of its own each frame, closer, so it stays sharp when it's shown larger. */
const useMagnify = () => {
  const node = useRef<THREE.Mesh>(null);
  const uniforms = useRef({
    uCentre: { value: new THREE.Vector2() },
    uPicture: { value: null as THREE.Texture | null },
    uReach: { value: 1 },
  });
  const target = Drei.useFBO(PIXELS, PIXELS, {
    samples: 4,
    type: THREE.HalfFloatType,
  });

  Fiber.useFrame(({ camera, gl, scene, size }) => {
    const lens = node.current?.parent;

    if (!lens || !(camera instanceof THREE.PerspectiveCamera)) {
      return;
    }

    if (!lens.parent?.parent?.visible) {
      return;
    }

    const { uCentre, uPicture, uReach } = uniforms.current;
    const seen = view.measure({ camera, lens, size });
    const ratio = gl.getPixelRatio();

    uCentre.value.set(seen.left, size.height - seen.top).multiplyScalar(ratio);
    uPicture.value = target.texture;
    uReach.value = seen.reach * ratio;

    picture.take({ ...seen, camera, gl, lens, picture: target, scene, size });
  }, PRIORITY);

  const onBeforeCompile = useCallback(
    (program: THREE.WebGLProgramParametersWithUniforms) => {
      Object.assign(program.uniforms, uniforms.current);
      shader.patch(program);
    },
    []
  );

  return { node, onBeforeCompile };
};

export { useMagnify };
