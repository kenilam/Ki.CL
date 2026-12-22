import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

const Bar: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout
      alignItems='center'
      display='flex'
      gap='narrow'
      justifyContent='space-between'
      wrap
    >
      <div>{children}</div>
    </Layout>
  );
};

export { Bar };
