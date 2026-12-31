import React, { type PropsWithChildren } from 'react';

// Libraries
import classNames from 'classnames';

// Hooks
import { useResponsive } from 'design/hooks';

// Views
import { Pause } from '@/views/context';

// Three
import { Canvas } from '@/three';

// Partials
import { Effects } from './effects';
import { Redraw } from './redraw';
import { Studio } from './studio';

// Constants
import { CLASS_NAME as ROOT } from '@/views/blog/constants';

const CLASS_NAME = `${ROOT}__stage`;

/** `front` is for a stage drawn over the page, whose slots sit on cards of their own colour. */
type Props = PropsWithChildren<{ front?: boolean }>;

const Stage: React.FunctionComponent<Props> = ({ children, front }) => {
  const { prefersReducedMotion: still } = useResponsive();

  return (
    <div
      aria-hidden
      className={classNames(
        CLASS_NAME,
        'kicl-inset-0',
        'kicl-pointer-events-none',
        'kicl-position-fixed',
        'kicl-print-hidden',
        { 'kicl-background-color-body': !front }
      )}
    >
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
        <Studio />
        {children}
        <Effects />
        <Pause />
        <Redraw />
      </Canvas>
    </div>
  );
};

export { Stage };
