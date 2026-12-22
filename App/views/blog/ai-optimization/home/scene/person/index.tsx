import React from 'react';

// Partials
import { Row, Sheet } from '@/views/blog/ai-optimization/home/scene/context';

// Constants
import {
  SHEET,
  WORDS,
} from '@/views/blog/ai-optimization/home/scene/constants';

const X = -SHEET.width / 2 - 0.2;

const PICTURE = { height: 0.7, width: 1.6, y: 0.4 };

const Person: React.FunctionComponent = () => {
  return (
    <Sheet at={[X, 0.25, 0]} colour='paper'>
      <Row {...PICTURE} />
      {WORDS.map(({ person, width }) => {
        return <Row key={person} width={width} y={person} />;
      })}
    </Sheet>
  );
};

export { Person };
