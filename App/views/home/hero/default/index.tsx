import React from 'react';

import classNames from 'classnames';

import { Byline, Mark, Tagline, Title, Works } from '@/views/home/hero/context';

const Default: React.FunctionComponent = () => {
  return (
    <>
      <Title />
      <Mark />
      <Byline />
      <Works />
      <aside
        className={classNames(
          'kicl-inset-block-end-wide',
          'kicl-max-inline-size-columns-4',
          'kicl-position-sticky'
        )}
      >
        <Tagline />
      </aside>
    </>
  );
};

export { Default };
