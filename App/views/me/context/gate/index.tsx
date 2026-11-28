import React from 'react';

// Routes
import { Navigate, Outlet } from 'design/router';

// Components
import { Spinner } from 'design/components';

// Views
import { useViewsContext } from '@/views/context';

/** The routes inside need a signed-in user. Anyone else goes to the parent page. */
const Gate: React.FunctionComponent = () => {
  const { loading, me } = useViewsContext();

  if (loading) {
    return <Spinner />;
  }

  if (!me) {
    return <Navigate replace to='..' />;
  }

  return <Outlet />;
};

export { Gate };
