import React from 'react';

import { Layout } from 'design/components';

import {
  Lines,
  Title,
} from '@/views/resume/home/page/article/timeline/earlier/context';

const Default: React.FunctionComponent = () => {
  return (
    <Layout
      alignItems='baseline'
      autoFlow='column'
      frames='3fr--9fr'
      gap='normal'
    >
      <div>
        <Title />
        <Lines />
      </div>
    </Layout>
  );
};

export { Default };
