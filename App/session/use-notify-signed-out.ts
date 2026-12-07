import { useCallback } from 'react';

import { useNotificationContext } from 'notification';

/** The visitor's signed-in session ended and an anonymous one took its place, so they're told in the bell. */
function useNotifySignedOut() {
  const { push } = useNotificationContext();

  return useCallback(() => {
    push({
      id: crypto.randomUUID(),
      level: 'WARNING',
      namespace: 'common',
      title: { key: 'session', values: { context: 'ended' } },
      message: { key: 'session', values: { context: 'guest' } },
    });
  }, [push]);
}

export { useNotifySignedOut };
