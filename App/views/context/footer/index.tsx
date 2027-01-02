import React from 'react';

import classNames from 'classnames';

import { Layout } from 'design/components';

import { Explore, type Lead } from './explore';
import { useInverse } from '@/views/use-inverse';

type Props = React.PropsWithChildren<{
  /** The page the large link opens. The experiments when left out. */
  lead?: Lead;
}>;

const Footer: React.FunctionComponent<Props> = ({ children, lead }) => {
  const inverse = useInverse();

  return (
    <Layout alignContent='start' autoFlow='row' gap='none'>
      <footer
        className={classNames(
          inverse,
          'kicl-background-color-body',
          'kicl-grid-template-columns-shrink',
          'kicl-inline-size-full',
          'kicl-min-block-size-screen',
          'kicl-padding-block-end-extreme',
          'kicl-position-relative',
          'kicl-print-hidden',
          'kicl-scroll-enter',
          'kicl-scroll-snap-align-start'
        )}
      >
        <Explore lead={lead} />
        {children}
      </footer>
    </Layout>
  );
};

export { Footer };
