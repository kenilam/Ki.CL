import React, { type PropsWithChildren } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/context/demo/constants';

// Styles
import './styles.scss';

const Stage: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout alignContent='start' autoFlow='row' gap='normal'>
      <div
        className={classNames(
          `${CLASS_NAME}__stage`,
          'kicl-border-radius-md',
          'kicl-padding'
        )}
      >
        {children}
      </div>
    </Layout>
  );
};

export { Stage };
