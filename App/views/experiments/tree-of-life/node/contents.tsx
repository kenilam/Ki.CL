import React from 'react';

// Components
import { Frame, Heading } from 'design/components';

// Routes
import { Outlet } from 'design/router';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { NodeProvider } from './context';

// Partials
import { Back } from './back';
import { Controls } from './controls';
import { Labels } from './labels';
import { Panel } from './panel';
import { Scene } from './scene';

// Context
import { DocumentTitle } from '@/views/context';

// The `h1` is the experiment's name: the taxon's title is missing until the lineage resolves.
const Contents: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <NodeProvider>
      <DocumentTitle>{t('experiment')}</DocumentTitle>
      <Heading is='h1' className='kicl-hidden'>
        {t('experiment')}
      </Heading>

      {/* The labels are placed in the canvas's own coordinates, so they share its box. */}
      <Frame>
        <figure className='kicl-position-relative'>
          <Scene />
          <Labels />
        </figure>
      </Frame>

      <Panel />

      <Controls />

      <Back />

      <Outlet />
    </NodeProvider>
  );
};

export { Contents };
