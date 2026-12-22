import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Apart } from './article/apart';
import { Changed } from './article/changed';
import { Got } from './article/got';
import { Readers } from './article/readers';
import { References } from './article/references';
import { Ruled } from './article/ruled';
import { Tab } from './article/tab';
import { Why } from './article/why';
import { Writes } from './article/writes';
import { Wrong } from './article/wrong';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import { CLASS_NAME, TITLE_ID } from '@/views/blog/ai-optimization/constants';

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
        <Readers />
        <Got />
        <Why />
        <Ruled />
        <Writes />
        <Wrong />
        <Apart />
        <Tab />
        <Changed />
        <References />
      </article>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
};

export { Contents };
