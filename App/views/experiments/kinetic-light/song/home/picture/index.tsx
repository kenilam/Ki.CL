import React from 'react';

// Libraries
import classNames from 'classnames';

// Three
import { Canvas } from '@/three';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { usePieceContext } from '@/views/experiments/kinetic-light/song/context';

import { Scene } from '@/views/experiments/kinetic-light/context';
import { useSongHomeContext } from '@/views/experiments/kinetic-light/song/home/context';

// Constants
import { CLASS_NAME as VIEW } from '@/views/experiments/kinetic-light/constants';

const CLASS_NAME = `${VIEW}__stage`;

const Picture: React.FunctionComponent = () => {
  const { ready } = useSongHomeContext();
  const { piece } = usePieceContext();
  const { t } = useTranslation('kinetic-light');

  if (!ready) {
    return null;
  }

  return (
    <Canvas
      aria-label={t('scene', { title: piece.title })}
      camera={{ far: 400, fov: 50, near: 0.05 }}
      className={classNames(
        CLASS_NAME,
        'kicl-block-size-full',
        'kicl-inline-size-full',
        'kicl-inset-0',
        'kicl-position-absolute'
      )}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      role='img'
    >
      <Scene />
    </Canvas>
  );
};

export { Picture };
