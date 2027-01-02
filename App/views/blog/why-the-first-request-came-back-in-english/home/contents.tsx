import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Cached } from './article/cached';
import { Cause } from './article/cause';
import { Left } from './article/left';
import { References } from './article/references';
import { Reproduce } from './article/reproduce';
import { Symptom } from './article/symptom';
import { Unanswered } from './article/unanswered';
import { Wait } from './article/wait';
import { Yours } from './article/yours';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import {
  CLASS_NAME,
  TITLE_ID,
} from '@/views/blog/why-the-first-request-came-back-in-english/constants';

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
        <Symptom />
        <Cause />
        <Reproduce />
        <Cached />
        <Wait />
        <Unanswered />
        <Left />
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
