import { useEffect } from 'react';

import {
  Kicl_IdentityMeDocument,
  Kicl_PortfoliosDocument,
  skipToken,
  useQuery,
} from 'api/client';

// Constants
import { PATH } from '@/views/portfolio/moonshot/constants';
import { SESSION_ENDED } from '@/views/portfolio/moonshot/gate/constants';

/**
 * The portfolio pieces are shared with a small audience on purpose - the gate
 * rides the platform's existing credential flow (identitySignIn mutation +
 * session cookies) rather than inventing a second one. Each piece has its own
 * list of users (`portfolio-access`), so signing in for one doesn't open the
 * others.
 *
 * It asks the server rather than reading the `aud` cookie: a session signed
 * out or revoked elsewhere keeps its cookies until they expire.
 */
const useAccess = () => {
  const me = useQuery(Kicl_IdentityMeDocument, {
    fetchPolicy: 'network-only',
  });
  const { refetch } = me;

  useEffect(() => {
    const ended = async () => {
      try {
        await refetch();
      } catch {
        // The query's `error` is set, which shows the sign-in.
      }
    };

    addEventListener(SESSION_ENDED, ended);

    return () => {
      return removeEventListener(SESSION_ENDED, ended);
    };
  }, [refetch]);

  const signedIn = !me.error && me.data?.identityMe?.aud === 'user';

  const portfolios = useQuery(
    Kicl_PortfoliosDocument,
    signedIn ? { fetchPolicy: 'network-only' } : skipToken
  );

  const allowed = Boolean(
    signedIn &&
    portfolios.data?.portfolios.some((portfolio) => {
      return portfolio.path === PATH;
    })
  );

  return {
    allowed,
    loading:
      (me.loading && !me.data) || (portfolios.loading && !portfolios.data),
    signedIn,
  };
};

export { useAccess };
