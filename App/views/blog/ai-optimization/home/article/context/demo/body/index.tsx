import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/context/demo/constants';

// Styles
import './styles.scss';

const Body: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout alignContent='start' autoFlow='row' gap='narrow'>
      <div className={`${CLASS_NAME}__body`}>{children}</div>
    </Layout>
  );
};

export { Body };
