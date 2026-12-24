import React from 'react';

// Partials
import { Line } from './line';

// Constants
import {
  CARDS,
  type Name,
} from '@/views/blog/ai-translation/home/scene/constants';

type Props = { name: Name };

const Lines: React.FunctionComponent<Props> = ({ name }) => {
  return (
    <>
      {CARDS[name].lines.map((_, row) => {
        return <Line name={name} row={row} key={row} />;
      })}
    </>
  );
};

export { Lines };
