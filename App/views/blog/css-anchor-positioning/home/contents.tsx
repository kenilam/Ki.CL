import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Anchors } from './article/anchors';
import { Beyond } from './article/beyond';
import { Browsers } from './article/browsers';
import { Fallback } from './article/fallback';
import { Fits } from './article/fits';
import { Keyboard } from './article/keyboard';
import { Name } from './article/name';
import { Place } from './article/place';
import { Quick } from './article/quick';
import { References } from './article/references';
import { Size } from './article/size';
import { Supports } from './article/supports';
import { Why } from './article/why';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import {
  CLASS_NAME,
  TITLE_ID,
} from '@/views/blog/css-anchor-positioning/constants';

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
        <Why />
        <Quick />
        <Name />
        <Place />
        <Fallback />
        <Size />
        <Beyond />
        <Supports />
        <Fits />
        <Anchors />
        <Keyboard />
        <Browsers />
        <References />
      </article>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
};

export { Contents };
