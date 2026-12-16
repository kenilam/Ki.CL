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

const Demo: React.FunctionComponent = () => {
  return (
    <DemoProvider
      name='place'
      rules={[Snippets.ANCHOR_NAME, Snippets.POSITION_AREA]}
    >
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
