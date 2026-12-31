import { useCallback, useEffect, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Views
import { useColours } from '@/views/blog/context';

// Three
import { Fiber, THREE } from '@/three';

// Shader
import * as shader from './shader';

// Constants
import {
  LETTERS,
  type Id,
} from '@/views/blog/gradient-text-over-a-canvas/home/scene/constants';

const HELD = 0.4;
const RADIUS = 1.8;
const REACH = { x: 1.5, y: 0.6 };
const SPEED = 0.45;

/** One ball drifts across both letters, so each is told where it stands. */
const useGradient = ({ id }: { id: Id }) => {
  const { rims } = useColours();
  const { prefersReducedMotion: still } = useResponsive();

  const uniforms = useRef({
    uFirst: { value: new THREE.Color() },
    uMiddle: { value: new THREE.Vector2() },
    uOffset: { value: LETTERS[id] },
    uSecond: { value: new THREE.Color() },
    uThird: { value: new THREE.Color() },
    uRadius: { value: RADIUS },
  });

  useEffect(() => {
    uniforms.current.uFirst.value.set(rims.side);
    uniforms.current.uSecond.value.set(rims.back);
    uniforms.current.uThird.value.set(rims.under);
  }, [rims]);

  Fiber.useFrame(({ clock }) => {
    const time = still ? HELD : clock.elapsedTime * SPEED;

    uniforms.current.uMiddle.value.set(
      Math.sin(time) * REACH.x,
      Math.sin(time * 1.6) * REACH.y
    );
  });

  return useCallback((program: THREE.WebGLProgramParametersWithUniforms) => {
    Object.assign(program.uniforms, uniforms.current);

    program.vertexShader = program.vertexShader
      .replace('#include <common>', shader.VERTEX)
      .replace('#include <begin_vertex>', shader.PLACE);
    program.fragmentShader = program.fragmentShader
      .replace('#include <common>', shader.FRAGMENT)
      .replace('#include <color_fragment>', shader.COLOUR);
  }, []);
};

export { useGradient };
