import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

const Narrow: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout autoFlow='row' gap='wide'>
      <div>{children}</div>
    </Layout>
  );
};

export { Narrow };
