import { Kicl_MeDocument, skipToken, useQuery } from 'api/client';

// Session
import { useSessionContext } from '@/session';

/**
 * The signed-in user, or no one for an anonymous visitor. Every caller reads
 * the same cached `Me`, so a sign-in or sign-out anywhere updates them all.
 */
function useAccountContext() {
  const { live } = useSessionContext();

  // `Me` needs a session, anonymous or not.
  const { data, error, loading } = useQuery(
    Kicl_MeDocument,
    live ? { fetchPolicy: 'cache-first' } : skipToken
  );

  const me = error ? undefined : data?.me;

  return {
    loading: loading && !data,
    me: me?.aud === 'user' ? me : undefined,
  };
}

export { useAccountContext };
