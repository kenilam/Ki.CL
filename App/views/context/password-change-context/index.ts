import { useCallback, useState } from 'react';

import {
  type PasswordChangeRequestInput,
  Kicl_IdentityPasswordChangeCompleteDocument,
  Kicl_IdentityPasswordChangeDocument,
  Kicl_IdentityPasswordChangeRequestDocument,
  Kicl_IdentityPasswordChangeUpdatedDocument,
  skipToken,
  useMutation,
  useQuery,
  useSubscription,
} from 'api/client';

// Routes
import { useLocation } from 'design/router';

// Views
import { PAGES } from '@/views/routes';

type Stage =
  'loading' | 'idle' | 'waiting' | 'saving' | 'done' | 'expired' | 'failed';

/**
 * A password change confirmed by email. `start` has the API check the
 * current password, keep the new one and send the link, then a subscription
 * waits for the link to be opened.
 *
 * It runs at the root, so the wait carries on after the page is left. Only the
 * tab that had the page open waits: the link opens the site in another tab,
 * and if both completed the change, one of them would fail. On the page it
 * asks the API for a request that is still open, so a reload there carries on.
 */
function usePasswordChangeContext() {
  const here = useLocation().pathname === PAGES.password;

  // What this tab did since it opened the page. Until then, the API's answer decides.
  const [local, setLocal] = useState<{ id: string; stage: Stage }>();

  const { data, loading } = useQuery(
    Kicl_IdentityPasswordChangeDocument,
    here ? { fetchPolicy: 'network-only' } : skipToken
  );

  const open = here ? data?.identityPasswordChange : undefined;
  const id = local?.id ?? open?.id ?? '';
  const stage =
    local?.stage ?? (loading ? 'loading' : open ? 'waiting' : 'idle');
  const busy = stage === 'waiting' || stage === 'saving';

  // Kept once the page has found it, so leaving the page doesn't end the wait.
  if (open && !local) {
    setLocal({ id: open.id, stage: 'waiting' });
  }

  // Leaving the page after it showed how the change ended puts the form back for next time.
  const [wasHere, setWasHere] = useState(here);

  if (wasHere !== here) {
    setWasHere(here);

    if (wasHere && !busy) {
      setLocal(undefined);
    }
  }

  const [request] = useMutation(Kicl_IdentityPasswordChangeRequestDocument);
  const [complete] = useMutation(Kicl_IdentityPasswordChangeCompleteDocument);

  /** Rejects with the API's error, for the form to show. */
  const start = useCallback(
    async (values: PasswordChangeRequestInput) => {
      const { data } = await request({
        variables: { passwordChangeRequest: values },
      });

      if (data) {
        setLocal({
          id: data.identityPasswordChangeRequest.id,
          stage: 'waiting',
        });
      }
    },
    [request]
  );

  const finish = useCallback(async () => {
    setLocal({ id, stage: 'saving' });

    try {
      await complete({ variables: { passwordChangeComplete: { id } } });
      setLocal({ id, stage: 'done' });
    } catch {
      setLocal({ id, stage: 'failed' });
    }
  }, [complete, id]);

  // Only open while waiting, so the API stops watching once this has its answer.
  useSubscription(Kicl_IdentityPasswordChangeUpdatedDocument, {
    onData: ({ data: { data } }) => {
      const status = data?.identityPasswordChangeUpdated.status;

      if (status === 'CONFIRMED') {
        void finish();
      }

      if (status === 'EXPIRED') {
        setLocal({ id, stage: 'expired' });
      }
    },
    onError: () => {
      return setLocal({ id, stage: 'failed' });
    },
    skip: stage !== 'waiting',
    variables: { id },
  });

  const reset = useCallback(() => {
    return setLocal({ id: '', stage: 'idle' });
  }, []);

  return { reset, stage, start };
}

export { usePasswordChangeContext };
