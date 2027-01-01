import { useCallback, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Three
import { Fiber, type THREE } from '@/three';

// Constants
import { CANVAS } from '@/views/blog/html-in-canvas/home/scene/constants';

const SPEED = 0.9;

/** A moment with a clear wave in it, for a visitor who asked for less motion. */
const HELD = 2.2;

/** How far the canvas is pushed out at a place. Its edges stay put, since the frame holds them. */
const WAVES = `
uniform float uTime;

float toHeight(vec2 at) {
  vec2 edge = at / vec2(${(CANVAS.width / 2).toFixed(3)}, ${(CANVAS.height / 2).toFixed(3)});
  vec2 held = 1.0 - pow(clamp(abs(edge), 0.0, 1.0), vec2(4.0));
  float swell = sin(dot(at, vec2(1.5, 0.7)) - uTime);
  float ripple = sin(dot(at, vec2(-0.8, 1.6)) - uTime * 0.7 + 1.0);
  return (swell * 0.3 + ripple * 0.14) * held.x * held.y;
}

vec2 toSlope(vec2 at) {
  const float NEAR = 0.01;
  return vec2(
    toHeight(at + vec2(NEAR, 0.0)) - toHeight(at - vec2(NEAR, 0.0)),
    toHeight(at + vec2(0.0, NEAR)) - toHeight(at - vec2(0.0, NEAR))
  ) / (2.0 * NEAR);
}
`;

/** Bends the sheet with its words on it, in the picture and in its shadow. */
const useWaves = () => {
  const time = useRef({ value: HELD });
  const { prefersReducedMotion: still } = useResponsive();

  Fiber.useFrame(({ clock }) => {
    time.current.value = still ? HELD : clock.elapsedTime * SPEED;
  });

  return useCallback((program: THREE.WebGLProgramParametersWithUniforms) => {
    program.uniforms.uTime = time.current;
    program.vertexShader = program.vertexShader
      .replace('#include <common>', `#include <common>${WAVES}`)
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
objectNormal = normalize(objectNormal - vec3(toSlope(position.xy) * objectNormal.z, 0.0));`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
transformed.z += toHeight(position.xy);`
      );
  }, []);
};

export { useWaves };
