import { useCallback } from 'react';

import { Kicl_IdentitySignOutDocument, useMutation } from 'api/client';

import { useEnded } from './use-ended';

/** Signs the user out without a page load. */
function useSignOut() {
  const ended = useEnded();
  const [signOut] = useMutation(Kicl_IdentitySignOutDocument);

  return useCallback(async () => {
    await signOut();
    await ended();
  }, [ended, signOut]);
}

export { useSignOut };
