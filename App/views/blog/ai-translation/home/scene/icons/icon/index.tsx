import React from 'react';

// Views
import { GLOSS, useColours, useRim } from '@/views/blog/context';

// Hooks
import { useFloat } from './use-float';
import { useStrokes } from './use-strokes';

// Constants
import type { Name } from '@/views/blog/ai-translation/home/scene/constants';

type Props = { name: Name };

const Icon: React.FunctionComponent<Props> = ({ name }) => {
  const node = useFloat(name);
  const geometry = useStrokes(name);
  const { paper } = useColours();
  const rim = useRim();

  return (
    <mesh geometry={geometry} ref={node}>
      <meshPhysicalMaterial onBeforeCompile={rim} {...GLOSS} color={paper} />
    </mesh>
  );
};

export { Icon };
