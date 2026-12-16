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
import { Back } from './back';

// Styles
import './styles.scss';

const RULES = [Snippets.ANCHOR_NAME, Snippets.POSITION_AREA, Snippets.BACK];

const START = { block: 0.5, inline: null };

const Fixed: React.FunctionComponent = () => {
  return (
    <DemoProvider
      name='fixed'
      rules={RULES}
      start={START}
      tries={Snippets.ABOVE}
    >
      <Figure>
        <Stage>
          <Back />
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

export { Fixed };
