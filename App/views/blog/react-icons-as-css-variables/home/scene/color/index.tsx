import React from 'react';

// Views
import { GLOSS, useColours, usePlate } from '@/views/blog/context';

// Hooks
import { useSlide } from './use-slide';

// Constants
import {
  COLOR,
  PLATE,
} from '@/views/blog/react-icons-as-css-variables/home/scene/constants';

const Color: React.FunctionComponent = () => {
  const node = useSlide();
  const geometry = usePlate(COLOR);
  const { mark } = useColours();

  return (
    <mesh geometry={geometry} position={[0, 0, -PLATE.depth]} ref={node}>
      <meshPhysicalMaterial {...GLOSS} color={mark} />
    </mesh>
  );
};

export { Color };
