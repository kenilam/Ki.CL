import React from 'react';

import classNames from 'classnames';

import { Layout } from 'design/components';

import { Open } from './open';
import { Posts } from './posts';
import { Title } from './title';

import { CLASS_NAME, TITLE_ID } from './constants';

const Blog: React.FunctionComponent = () => {
  return (
    <Layout alignContent='center' autoFlow='row' gap='wider'>
      <section
        aria-labelledby={TITLE_ID}
        className={classNames(
          CLASS_NAME,
          'kicl-background-color-body',
          'kicl-inline-size-full',
          'kicl-min-block-size-screen',
          'kicl-padding-block-extreme',
          'kicl-padding-inline-frame-columns-12',
          'kicl-position-relative',
          'kicl-scroll-snap-align-start'
        )}
      >
        <Title />
        <Posts />
        <Open />
      </section>
    </Layout>
  );
};

export { Blog };
