import React from 'react';

// Partials
import {
  Anchor,
  Caption,
  DemoProvider,
  Dropdown,
  Figure,
  Hint,
  Snippets,
  Stage,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const RULES = [
  Snippets.ANCHOR_NAME,
  Snippets.POSITION_AREA,
  Snippets.FALLBACKS,
  Snippets.ANCHOR_SIZE,
];

const Demo: React.FunctionComponent = () => {
  return (
    <DemoProvider name='size' rules={RULES}>
      <Figure>
        <Stage>
          <Anchor />
          <Dropdown />
        </Stage>
        <Caption>
          <Hint />
        </Caption>
      </Figure>
    </DemoProvider>
  );
};

export { Demo };
