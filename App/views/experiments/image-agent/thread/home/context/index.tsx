import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Context
import { ComposerProvider } from '@/views/experiments/image-agent/context';

// Hooks
import { useBusyContext } from './busy-context';
import { useChoosingContext } from './choosing-context';
import { useFreshContext } from './fresh-context';
import { useSenderContext } from './sender-context';
import { useThreadContext } from './thread-context';

type ContextValue = ReturnType<typeof useThreadContext> &
  ReturnType<typeof useBusyContext> &
  ReturnType<typeof useChoosingContext> &
  ReturnType<typeof useFreshContext> &
  Pick<ReturnType<typeof useSenderContext>, 'retry' | 'send'>;

const Context = createContext<ContextValue | null>(null);

/** The conversation the URL names, and what the person can do in it. */
const ThreadHomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const thread = useThreadContext();
  const sender = useSenderContext(thread);
  const busy = useBusyContext(thread);
  const fresh = useFreshContext(thread);
  const choosing = useChoosingContext({ ...busy, ...sender });
  const { error, loading, retry, send } = sender;

  const value = { ...thread, ...busy, ...choosing, ...fresh, retry, send };

  // The page shows the thread's error and loading; the composer shows the send's.
  return (
    <Context.Provider value={value}>
      <ComposerProvider
        busy={value.busy}
        error={error}
        loading={loading}
        send={send}
      >
        {children}
      </ComposerProvider>
    </Context.Provider>
  );
};

const useThreadHomeContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useThreadHomeContext needs the ThreadHomeProvider around it.'
    );
  }

  return context;
};

export { ThreadHomeProvider, useThreadHomeContext };

// For the slices that read another slice.
export type { useBusyContext } from './busy-context';
export type { useSenderContext } from './sender-context';
export type { useThreadContext } from './thread-context';
