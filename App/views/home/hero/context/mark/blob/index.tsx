import React, { useRef } from 'react';

import classNames from 'classnames';

// Flow
import { Canvas } from '@/flow';

// Hooks
import { useAir } from './use-air';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from '@/views/home/hero/context/mark/constants';
import { BODY } from './constants';

type Props = { onDrawn: () => void; onMissing: () => void };

/** A small body of the experiments' rods, which holds itself together. */
const Blob: React.FunctionComponent<Props> = ({ onDrawn, onMissing }) => {
  const box = useRef<HTMLDivElement>(null);
  const read = useAir(box);

  return (
    <div
      className={classNames(
        `${CLASS_NAME}__blob`,
        'kicl-pointer-events-none',
        'kicl-position-absolute',
        'kicl-z-index-behind'
      )}
      ref={box}
    >
      <Canvas
        body={BODY}
        className={classNames('kicl-block-size-full', 'kicl-inline-size-full')}
        onDrawn={onDrawn}
        onMissing={onMissing}
        read={read}
      />
    </div>
  );
};

export { Blob };
