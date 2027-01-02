import React from 'react';

import classNames from 'classnames';

import { useResponsive } from 'design/hooks';

import { Canvas } from '@/three';

import { Effects, Pause, Studio, Voxels } from '@/views/context';

import { Debris } from './debris';
import { Drive } from './drive';
import { Rig } from './rig';
import { Settle } from './settle';

type Props = Pick<React.ComponentProps<typeof Rig>, 'toPose'> &
  React.ComponentProps<typeof Settle>;

/** The mark for a browser or a graphics card that can't draw the rods. */
const Cubes: React.FunctionComponent<Props> = ({ onDrawn, toPose }) => {
  const { prefersReducedMotion: still } = useResponsive();

  return (
    <>
      <Canvas
        camera={{ fov: 30, position: [0, 0, 19] }}
        className={classNames(
          'kicl-block-size-full',
          'kicl-inline-size-full',
          'kicl-inset-0',
          'kicl-position-absolute'
        )}
        dpr={[1, 1.25]}
        frameloop={still ? 'demand' : 'always'}
        gl={{ antialias: true }}
        shadows
      >
        <Drive>
          <Rig toPose={toPose}>
            <Studio />
            <Voxels />
          </Rig>
          <Debris />
          <Effects />
          <Pause />
          <Settle onDrawn={onDrawn} />
        </Drive>
      </Canvas>
      <div
        className={classNames(
          'kicl-inset-0',
          'kicl-position-absolute',
          'kicl-tone-clamp'
        )}
      />
    </>
  );
};

export { Cubes };
