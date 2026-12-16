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

const RULES = [Snippets.ANCHOR_NAME, Snippets.POSITION_AREA];

const START = { block: 0.82, inline: null };

const Crop: React.FunctionComponent = () => {
  return (
    <DemoProvider name='fits' rules={RULES} start={START}>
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

export { Crop };
