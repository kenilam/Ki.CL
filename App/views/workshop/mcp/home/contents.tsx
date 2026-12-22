import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Partials
import { Header } from './article/header';
import { Plugins } from './article/plugins';

// Constants
import { CLASS_NAME, TITLE_ID } from '@/views/workshop/mcp/constants';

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
        <Plugins />
      </article>
    </Layout>
  );
};

export { Contents };
