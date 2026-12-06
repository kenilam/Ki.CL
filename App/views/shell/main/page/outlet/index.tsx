import React, { Suspense } from 'react';

// Routes
import { Outlet as Origin } from 'design/router';

// Partials
import { Contact } from '@/views/shell/context';
import { SignOut } from '@/views/context';

const Notification = React.lazy(async () => {
  const { Notification } = await import('notification');

  return { default: Notification };
});

const Outlet: React.FunctionComponent = () => {
  return (
    <>
      <Origin />
      {/* Here, not in a menu or a page: any page's button opens them, with the menus closed. */}
      <SignOut />
      <Contact />
      <Suspense fallback={null}>
        <Notification />
      </Suspense>
    </>
  );
};

export { Outlet };
