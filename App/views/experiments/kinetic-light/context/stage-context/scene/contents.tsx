import React, { useMemo, useRef } from 'react';

// Libraries
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import type { BloomEffect } from 'postprocessing';

// Three
import { Fiber } from '@/three';

// Context
import { useSceneContext } from './context';

// Partials
import { Balls } from './balls';
import { Camera } from './camera';
import { Sheet } from './sheet';

// Stage
import { readPalette } from '@/views/experiments/kinetic-light/context/stage-context/palette';

// Styles
import '@/views/experiments/kinetic-light/context/stage-context/styles.scss';

const FOG_NEAR = 10;
const FOG_FAR = 45;
const BLOOM_PER_GLOW = 0.3;

const Contents: React.FunctionComponent = () => {
  const { settings } = useSceneContext();
  const { gl } = Fiber.useThree();
  const palette = useMemo(() => {
    return readPalette(gl.domElement);
  }, [gl]);
  const bloom = useRef<BloomEffect>(null);

  Fiber.useFrame(() => {
    if (bloom.current) {
      bloom.current.intensity = settings.glow * BLOOM_PER_GLOW;
    }
  });

  return (
    <>
      <color attach='background' args={[palette.paper]} />
      <fog attach='fog' args={[palette.paper, FOG_NEAR, FOG_FAR]} />
      <Camera />
      <Sheet />
      <Balls />
      <EffectComposer>
        <Bloom
          intensity={settings.glow * BLOOM_PER_GLOW}
          luminanceThreshold={0.6}
          mipmapBlur
          ref={bloom}
        />
      </EffectComposer>
    </>
  );
};

export { Contents };
