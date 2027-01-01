import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Changing } from './article/changing';
import { Checked } from './article/checked';
import { Choice } from './article/choice';
import { Downsides } from './article/downsides';
import { Existing } from './article/existing';
import { References } from './article/references';
import { Replaced } from './article/replaced';
import { Shared } from './article/shared';
import { Signed } from './article/signed';
import { Yours } from './article/yours';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import {
  CLASS_NAME,
  TITLE_ID,
} from '@/views/blog/moving-login-tokens-to-es384/constants';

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
        <Checked />
        <Signed />
        <Replaced />
        <Choice />
        <Downsides />
        <Changing />
        <Shared />
        <Existing />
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
