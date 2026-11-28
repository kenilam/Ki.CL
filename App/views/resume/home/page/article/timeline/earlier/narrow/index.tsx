import React from 'react';

import { Layout } from 'design/components';

import { Lines } from '@/views/resume/home/page/article/timeline/earlier/lines';
import { Title } from '@/views/resume/home/page/article/timeline/earlier/title';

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
