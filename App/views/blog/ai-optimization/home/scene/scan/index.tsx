import React from 'react';

// Views
import { useColours, usePlate } from '@/views/blog/context';

// Hooks
import { useSweep } from './use-sweep';

// Constants
import {
  FRONT,
  SHEET,
} from '@/views/blog/ai-optimization/home/scene/constants';

const LINE = { depth: 0.03, height: 0.05, radius: 0.025 };

const Scan: React.FunctionComponent = () => {
  const node = useSweep();
  const geometry = usePlate({ ...LINE, width: SHEET.width + 0.4 });
  const { accent } = useColours();

  return (
    <mesh geometry={geometry} position={[0, 0, FRONT + 0.08]} ref={node}>
      <meshBasicMaterial color={accent} toneMapped={false} />
    </mesh>
  );
};

export { Scan };
