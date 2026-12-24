import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Backend } from './article/backend';
import { Browser } from './article/browser';
import { Changed } from './article/changed';
import { Cost } from './article/cost';
import { Limits } from './article/limits';
import { Model } from './article/model';
import { Nightly } from './article/nightly';
import { References } from './article/references';
import { Review } from './article/review';
import { Source } from './article/source';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import { CLASS_NAME, TITLE_ID } from '@/views/blog/ai-translation/constants';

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
        <Source />
        <Model />
        <Cost />
        <Nightly />
        <Review />
        <Changed />
        <Browser />
        <Backend />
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
