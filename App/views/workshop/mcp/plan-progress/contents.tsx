import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Partials
import { Header } from './header';
import { Readme } from './readme';
import { Versions } from './versions';

// Constants
import { CLASS_NAME, TITLE_ID } from './constants';

const Contents: React.FunctionComponent = () => {
  return (
    <Layout gap='wider'>
      <article
        aria-labelledby={TITLE_ID}
        className={classNames(
          CLASS_NAME,
          'kicl-inline-size-full',
          'kicl-padding-block-extreme',
          'kicl-padding-inline-frame-columns-12'
        )}
      >
        <Header />
        <Readme />
        <Versions />
      </article>
    </Layout>
  );
};

export { Contents };
