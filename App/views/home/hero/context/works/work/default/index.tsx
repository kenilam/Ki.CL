import React from 'react';

import classNames from 'classnames';

import { HyperLink, Layout } from 'design/components';

import { EXPERIMENTS } from '@/views/routes';

import {
  Name,
  Preview,
  View,
} from '@/views/home/hero/context/works/work/context';

import type { Props } from '@/views/home/hero/context/works/work';

const Default: React.FunctionComponent<Props> = ({ plate }) => {
  const experiment = EXPERIMENTS.find((each) => {
    return each.plate === plate;
  });

  if (!experiment) {
    return null;
  }

  return (
    <Layout alignItems='center' fill={4} gap='wide'>
      <HyperLink
        className={classNames('kicl-inline-size-full', 'kicl-scroll-focus')}
        to={experiment.to}
        unstyled
      >
        <Name plate={plate} />
        <Preview plate={plate} />
        <View />
      </HyperLink>
    </Layout>
  );
};

export { Default };
