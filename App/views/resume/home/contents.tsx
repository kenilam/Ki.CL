import React from 'react';

import { StageProvider } from '@/views/context';
import { ResumeHomeProvider } from './context';
import { Page } from './page';

const Contents: React.FunctionComponent = () => {
  return (
    <ResumeHomeProvider>
      <StageProvider>
        <Page />
      </StageProvider>
    </ResumeHomeProvider>
  );
};

export { Contents };
