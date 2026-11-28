import React from 'react';

import classNames from 'classnames';

import { Byline, Mark, Tagline, Title, Works } from '@/views/home/hero/context';
import { Hint } from './hint';

const Narrow: React.FunctionComponent = () => {
  return (
    <>
      <Title />
      <div
        className={classNames('kicl-position-relative', 'kicl-scroll-leave')}
      >
        <Mark />
        <Byline />
        <Hint />
      </div>
      <Works />
      <aside className='kicl-padding-block-start-extreme'>
        <Tagline />
      </aside>
    </>
  );
};

export { Narrow };
