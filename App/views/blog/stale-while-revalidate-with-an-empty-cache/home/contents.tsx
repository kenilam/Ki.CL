import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Empty } from './article/empty';
import { Example } from './article/example';
import { Failed } from './article/failed';
import { Headers } from './article/headers';
import { Pattern } from './article/pattern';
import { References } from './article/references';
import { Reproduce } from './article/reproduce';
import { Wait } from './article/wait';
import { Yours } from './article/yours';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import {
  CLASS_NAME,
  TITLE_ID,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/constants';

const Contents: React.FunctionComponent = () => {
  return (
    <>
      <Stage>
        <Scene />
      </Stage>
      <article
        aria-labelledby={TITLE_ID}
        className={classNames(
          CLASS_NAME,
          'kicl-inline-size-full',
          'kicl-padding-inline-frame-columns-12',
          'kicl-position-relative'
        )}
      >
        <Intro />
        <Pattern />
        <Empty />
        <Example />
        <Reproduce />
        <Headers />
        <Wait />
        <Failed />
        <Yours />
        <References />
      </article>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
};

export { Contents };
