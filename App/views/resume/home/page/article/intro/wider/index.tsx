import React from 'react';

import classNames from 'classnames';

import { Layout } from 'design/components';

import {
  Links,
  Location,
  Summary,
  Title,
} from '@/views/resume/home/page/article/intro/context';

const Wider: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='column' frames='6fr--6fr' gap='wide'>
      <div
        className={classNames(
          'kicl-grid-template-rows-1fr-auto',
          'kicl-padding-inline-end-extreme'
        )}
      >
        <Title />
        <Layout autoFlow='row' gap='narrower' justifyItems='start'>
          <div
            className={classNames('kicl-grid-column-full', 'kicl-grid-row-2')}
          >
            <Summary />
            <Location />
            <Links />
          </div>
        </Layout>
      </div>
    </Layout>
  );
};

export { Wider };
