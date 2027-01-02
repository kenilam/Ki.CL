import React from 'react';

import classNames from 'classnames';

import { useResponsive } from 'design/hooks';

import { Canvas } from '@/three';

import { Effects, Pause, Studio, Voxels } from '@/views/context';

import { Drive } from './drive';

/** For a browser or a graphics card that can't draw the rods. */
const Cubes: React.FunctionComponent = () => {
  const { prefersReducedMotion: still } = useResponsive();

  return (
    <Canvas
      camera={{ fov: 30, position: [0, 0, 19] }}
      className={classNames(
        'kicl-block-size-full',
        'kicl-inline-size-full',
        'kicl-inset-0',
        'kicl-position-absolute'
      )}
      dpr={[1, 2]}
      frameloop={still ? 'demand' : 'always'}
      gl={{ antialias: true }}
      shadows
    >
      <Drive>
        <Studio />
        <Voxels />
        <Effects />
        <Pause />
      </Drive>
    </Canvas>
  );
};

export { Cubes };
