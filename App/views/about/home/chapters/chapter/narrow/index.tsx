import React from 'react';

import { Layout } from 'design/components';

import {
  Body,
  Title,
  Years,
} from '@/views/about/home/chapters/chapter/context';

import type { Props } from '@/views/about/home/chapters/chapter';

const Narrow: React.FunctionComponent<Props> = ({ id }) => {
  return (
    <Layout autoFlow='row' gap='narrow'>
      <article className='kicl-padding-inline-end-extreme'>
        <Years id={id} />
        <Title id={id} />
        <Body id={id} />
      </article>
    </Layout>
  );
};

export { Narrow };
