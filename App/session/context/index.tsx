import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
} from 'react';

import { onEnded, onUnauthenticated } from 'api/client';

// Hooks
import { isChallenge } from '@/session/is-challenge';
import { useSession } from '@/session/use-session';
import { useNotifySignedOut } from '@/session/use-notify-signed-out';

const Context = createContext<ReturnType<typeof useSession> | null>(null);

/**
 * Starts an anonymous session, after a Turnstile check when the API asks for
 * one. It sits at the root route, around the header as well as the page: the
 * API counts every request per session, and the header asks who is signed in.
 */
const SessionProvider: React.FunctionComponent<React.PropsWithChildren> = ({
  children,
}) => {
  const session = useSession();
  const { restart } = session;
  const notifySignedOut = useNotifySignedOut();

  useEffect(() => {
    return onUnauthenticated(restart);
  }, [restart]);

  useEffect(() => {
    return onEnded(notifySignedOut);
  }, [notifySignedOut]);

  return <Context.Provider value={session}>{children}</Context.Provider>;
};

function useSessionContext() {
  const session = useContext(Context);

  if (!session) {
    throw new Error('useSessionContext needs the SessionProvider around it.');
  }

  return session;
}

/**
 * Wraps a request the API may refuse with CAPTCHA_REQUIRED: the check is run
 * and the request sent once more. Any other error is thrown as it was.
 */
function useChallenged() {
  // Outside a SessionProvider there is no check to run, so the request just fails.
  const challenge = useContext(Context)?.challenge;

  return useCallback(
    async <T,>(request: () => Promise<T>): Promise<T> => {
      try {
        return await request();
      } catch (error) {
        if (!isChallenge(error) || !(await challenge?.())) {
          throw error;
        }

        return request();
      }
    },
    [challenge]
  );
}

export { SessionProvider, useChallenged, useSessionContext };
