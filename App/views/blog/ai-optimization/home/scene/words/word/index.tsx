import React from 'react';

// Partials
import { Row } from '@/views/blog/ai-optimization/home/scene/context';

// Hooks
import { useRead } from './use-read';

// Constants
import { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';

type Props = Pick<(typeof WORDS)[number], 'y'>;

const Word: React.FunctionComponent<Props> = ({ y }) => {
  const material = useRead({ y });
  const { width } = WORDS.find((word) => {
    return word.y === y;
  }) ?? { width: 0 };

  return <Row ref={material} width={width} y={y} />;
};

export { Word };
