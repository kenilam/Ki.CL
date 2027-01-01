import React from 'react';

// Libraries
import classNames from 'classnames';

// Views
import { Stage } from '@/views/blog/context';
import { Footer, Menu } from '@/views/context';

// Partials
import { Draw } from './article/draw';
import { Html } from './article/html';
import { Particles } from './article/particles';
import { Problem } from './article/problem';
import { References } from './article/references';
import { Support } from './article/support';
import { WebGl } from './article/webgl';
import { Intro } from './intro';
import { Scene } from './scene';

// Constants
import { CLASS_NAME, TITLE_ID } from '@/views/blog/html-in-canvas/constants';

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
        <Problem />
        <Draw />
        <Html />
        <WebGl />
        <Particles />
        <Support />
        <References />
      </article>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
};

export { Contents };
