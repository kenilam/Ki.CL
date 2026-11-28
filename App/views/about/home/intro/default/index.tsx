import React from 'react';

import classNames from 'classnames';

import { Layout } from 'design/components';

import { Lead, Links, Name, Title } from '@/views/about/home/intro/context';

const Default: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='column' frames='1fr--5fr--6fr' gap='wide'>
      <div
        className={classNames(
          'kicl-grid-template-rows-1fr-auto',
          'kicl-text-align-end'
        )}
      >
        <Title />
        <Layout autoFlow='row' gap='narrower' justifyItems='start'>
          <div
            className={classNames(
              'kicl-grid-column-3',
              'kicl-grid-row-2',
              'kicl-text-align-start'
            )}
          >
            <Name />
            <Lead />
            <Links />
          </div>
        </Layout>
      </div>
    </Layout>
  );
};

export { Default };
