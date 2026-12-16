import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

const Caption: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  return (
    <Layout
      alignItems='center'
      display='flex'
      gap='narrow'
      justifyContent='space-between'
      wrap='stack'
    >
      <figcaption>{children}</figcaption>
    </Layout>
  );
};

export { Caption };
