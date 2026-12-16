import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

const Default: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout autoFlow='column' frames='6fr--6fr' gap='wide'>
      <div>{children}</div>
    </Layout>
  );
};

export { Default };
