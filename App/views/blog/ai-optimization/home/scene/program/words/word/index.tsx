import React from 'react';

// Partials
import { Row } from '@/views/blog/ai-optimization/home/scene/context';

// Hooks
import { useFill } from './use-fill';

// Constants
import { WORDS } from '@/views/blog/ai-optimization/home/scene/constants';

type Props = Pick<(typeof WORDS)[number], 'program'>;

const Word: React.FunctionComponent<Props> = ({ program }) => {
  const node = useFill({ program });
  const { width } = WORDS.find((word) => {
    return word.program === program;
  }) ?? { width: 0 };

  return <Row ref={node} width={width} y={program} />;
};

export { Word };
