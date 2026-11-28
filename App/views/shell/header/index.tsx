import React from 'react';

import { GlobalHeader } from 'design/widgets';

import { Navigation } from '@/views/shell/context';
import { Language } from '@/views/context';

const Header: React.FunctionComponent = () => {
  return (
    <GlobalHeader after={<Language />}>
      <Navigation />
    </GlobalHeader>
  );
};

export { Header };
