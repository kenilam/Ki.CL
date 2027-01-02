import React from 'react';

import classNames from 'classnames';

import { Footer, Menu, Stage, StageProvider } from '@/views/context';

import { Chapters } from './chapters';
import { Intro } from './intro';

import { CLASS_NAME } from '@/views/about/constants';

const Contents: React.FunctionComponent = () => {
  return (
    <StageProvider>
      <Stage>
        <div
          className={classNames(
            CLASS_NAME,
            'kicl-inline-size-full',
            'kicl-padding-inline-frame-columns-12',
            'kicl-position-relative'
          )}
        >
          <Intro />
          <Chapters />
        </div>
      </Stage>
      <Footer>
        <Menu />
      </Footer>
    </StageProvider>
  );
};

export { Contents };
