import React from 'react';

// Views
import { useColours, usePlate } from '@/views/blog/context';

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
  const { accent } = useColours();

  return (
    <mesh geometry={geometry} position={[0, 0, -PLATE.depth]} ref={node}>
      <meshBasicMaterial color={accent} toneMapped={false} />
    </mesh>
  );
};

export { Color };
