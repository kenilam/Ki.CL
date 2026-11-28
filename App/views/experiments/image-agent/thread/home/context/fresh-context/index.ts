import { useCallback, useEffect, useState } from 'react';

// Context
import type { useThreadContext } from '@/views/experiments/image-agent/thread/home/context';

/**
 * Whether a message arrived while the page was open. Messages already there
 * when the thread first loaded show in full; later ones animate in.
 */
function useFreshContext({
  thread,
}: Pick<ReturnType<typeof useThreadContext>, 'thread'>) {
  const [loaded, setLoaded] = useState<ReadonlySet<string> | null>(null);

  useEffect(() => {
    setLoaded(null);
  }, [thread?.id]);

  useEffect(() => {
    if (thread && !loaded) {
      setLoaded(
        new Set(
          thread.messages.map(({ id }) => {
            return id;
          })
        )
      );
    }
  }, [loaded, thread]);

  const fresh = useCallback(
    (id: string) => {
      return Boolean(loaded) && !loaded?.has(id);
    },
    [loaded]
  );

  return { fresh };
}

export { useFreshContext };
