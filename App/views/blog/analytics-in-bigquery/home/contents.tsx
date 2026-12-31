import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Events } from './article/events';
import { Limits } from './article/limits';
import { Pipeline } from './article/pipeline';
import { Private } from './article/private';
import { Reading } from './article/reading';
import { References } from './article/references';
import { Why } from './article/why';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import {
  CLASS_NAME,
  TITLE_ID,
} from '@/views/blog/analytics-in-bigquery/constants';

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
        <Pipeline />
        <Why />
        <Events />
        <Private />
        <Reading />
        <Limits />
        <References />
      </article>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
};

export { Contents };
