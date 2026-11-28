import { useCallback, useMemo } from 'react';

// API
import {
  Kicl_ImageAgentRetryDocument,
  Kicl_ImageAgentSendDocument,
  useMutation,
} from 'api/client';

// Routes
import { useParams } from 'design/router';

// Session
import { isChallenge, useChallenged } from '@/session';

// Context
import type { useThreadContext } from '@/views/experiments/image-agent/thread/home/context';

// Constants
import { PARAM } from '@/views/experiments/image-agent/constants';

/**
 * Reply in a conversation, or run a failed turn again. The composer, the
 * choices on a question and the retry on a failure all use this, so they
 * show the same error and wait on the same request. Each resolves to
 * whether the agent accepted it.
 */
function useSenderContext({
  accept,
}: Pick<ReturnType<typeof useThreadContext>, 'accept'>) {
  const { [PARAM]: threadId = '' } = useParams();
  const [mutate, sent] = useMutation(Kicl_ImageAgentSendDocument);
  const [again, retried] = useMutation(Kicl_ImageAgentRetryDocument);
  const challenged = useChallenged();

  const send = useCallback(
    async (text: string) => {
      try {
        const { data } = await challenged(() => {
          return mutate({ variables: { text, threadId } });
        });
        if (!data?.imageAgentSend) {
          return false;
        }
        accept(data.imageAgentSend);
        return true;
      } catch {
        // Surfaced through `error`.
        return false;
      }
    },
    [accept, challenged, mutate, threadId]
  );

  /** Go back to one of the person's messages and ask it again. */
  const retry = useCallback(
    async (messageId: string) => {
      try {
        const { data } = await challenged(() => {
          return again({ variables: { messageId, threadId } });
        });
        if (!data?.imageAgentRetry) {
          return false;
        }
        accept(data.imageAgentRetry);
        return true;
      } catch {
        // Surfaced through `error`.
        return false;
      }
    },
    [accept, again, challenged, threadId]
  );

  // A check the session gate is running is not an error to show.
  const error = retried.error ?? sent.error;

  const shown = isChallenge(error) ? undefined : error;
  const loading = sent.loading || retried.loading;

  return useMemo(() => {
    return { error: shown, loading, retry, send };
  }, [loading, retry, send, shown]);
}

export { useSenderContext };
