import React, { Suspense } from 'react';

// Views
import { useViewsContext } from '@/views/context';

// Context
import { SignOutProvider } from './context';

const Dialog = React.lazy(async () => {
  const { Dialog } = await import('./dialog');

  return { default: Dialog };
});

/** The sign-out dialog, loaded only once someone is signed in. */
const SignOut: React.FunctionComponent = () => {
  const { me } = useViewsContext();

  if (!me) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <SignOutProvider>
        <Dialog />
      </SignOutProvider>
    </Suspense>
  );
};

export { SignOut };
