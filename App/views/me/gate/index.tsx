import React from 'react';

// Routes
import { Navigate, Outlet } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { useAccount } from '@/views/account/use-account';

/** The routes inside need a signed-in user. Anyone else goes to the parent page. */
const Gate: React.FunctionComponent = () => {
  const { loading, me } = useAccount();

  if (loading) {
    return <Spinner />;
  }

  if (!me) {
    return <Navigate replace to='..' />;
  }

  return <Outlet />;
};

export { Gate };
