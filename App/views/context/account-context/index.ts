import { Kicl_IdentityMeDocument, skipToken, useQuery } from 'api/client';

// Session
import { useSessionContext } from '@/session';

/**
 * The signed-in user, or no one for an anonymous visitor. Every caller reads
 * the same cached `identityMe`, so a sign-in or sign-out anywhere updates
 * them all.
 */
function useAccountContext() {
  const { live } = useSessionContext();

  // `identityMe` needs a session, anonymous or not.
  const { data, error, loading } = useQuery(
    Kicl_IdentityMeDocument,
    live ? { fetchPolicy: 'cache-first' } : skipToken
  );

  const me = error ? undefined : data?.identityMe;

  return {
    loading: loading && !data,
    me: me?.aud === 'user' ? me : undefined,
  };
}

export { useAccountContext };
