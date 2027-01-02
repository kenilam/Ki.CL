import React, { Suspense } from 'react';

import classNames from 'classnames';

import { Spinner } from 'design/components';
import { useResponsive } from 'design/hooks';

import { Reveal } from '@/views/context';

import { useHeroContext } from './context';

import { CLASS_NAME, TITLE_ID } from './constants';

const VERSIONS = {
  true: React.lazy(async () => {
    const { Narrow } = await import('./narrow');

    return { default: Narrow };
  }),
  false: React.lazy(async () => {
    const { Default } = await import('./default');

    return { default: Default };
  }),
};

/** The name, the mark and the first works, which wait for the mark. */
const Contents: React.FunctionComponent = () => {
  const { isNarrow } = useResponsive();
  const { ready } = useHeroContext();

  const Version = VERSIONS[String(isNarrow)];

  return (
    <Reveal in={ready}>
      <section
        aria-labelledby={TITLE_ID}
        className={classNames(
          CLASS_NAME,
          'kicl-inline-size-full',
          'kicl-padding-block-end-screen-quarter',
          'kicl-padding-inline-frame-columns-12',
          'kicl-position-relative',
          'kicl-scroll-snap-align-start'
        )}
      >
        <Suspense fallback={<Spinner position='inline' />}>
          <Version />
        </Suspense>
      </section>
    </Reveal>
  );
};

export { Contents };
