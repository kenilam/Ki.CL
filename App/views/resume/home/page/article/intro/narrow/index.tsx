import React from 'react';

import classNames from 'classnames';

import { Layout } from 'design/components';

import {
  Links,
  Location,
  Summary,
  Title,
} from '@/views/resume/home/page/article/intro/context';

const Narrow: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='row' gap='wide'>
      <div
        className={classNames(
          'kicl-grid-template-columns-shrink',
          'kicl-grid-template-rows-1fr-auto'
        )}
      >
        <Title />
        <Layout autoFlow='row' gap='narrower' justifyItems='start'>
          <div className='kicl-padding-inline-end-extreme'>
            <Summary />
            <Location />
            <Links />
          </div>
        </Layout>
      </div>
    </Layout>
  );
};

export { Narrow };
