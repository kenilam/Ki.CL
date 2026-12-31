import React from 'react';

import { Layout, ListItem } from 'design/components';

import type { Post as Data } from '@/views/routes';

import { Name } from './name';
import { Published } from './published';

type Props = Pick<Data, 'to'>;

const Post: React.FunctionComponent<Props> = ({ to }) => {
  return (
    <Layout autoFlow='row' gap='none' justifyItems='start'>
      <ListItem className='kicl-scroll-focus'>
        <Published to={to} />
        <Name to={to} />
      </ListItem>
    </Layout>
  );
};

export { Post, type Props };
