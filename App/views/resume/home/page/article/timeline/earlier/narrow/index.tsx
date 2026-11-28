import React from 'react';

import { Layout } from 'design/components';

import {
  Lines,
  Title,
} from '@/views/resume/home/page/article/timeline/earlier/context';

const Narrow: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='row' gap='narrow'>
      <div>
        <Title />
        <Lines />
      </div>
    </Layout>
  );
};

export { Narrow };
