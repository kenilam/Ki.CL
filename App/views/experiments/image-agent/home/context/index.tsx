import React, { PropsWithChildren } from 'react';

// Partials
import { ComposerProvider } from '@/views/experiments/image-agent/context';

// Hooks
import { useRunning } from './use-running';
import { useStart } from './use-start';

const ImageAgentHomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const sender = useStart();
  const busy = useRunning();

  return (
    <ComposerProvider
      busy={busy}
      error={sender.error}
      loading={sender.loading}
      send={sender.send}
    >
      {children}
    </ComposerProvider>
  );
};

export { ImageAgentHomeProvider };
