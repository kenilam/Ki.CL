import React, { Suspense } from 'react';

// Routes
import { Outlet as Origin } from 'design/router';

// Partials
import { Contact } from '@/views/shell/context';
import { SignOut } from '@/views/context';

// Routes
import { resolve } from './resolve';

// The bell is its own remote, Ki.CL-notifications, kept out of the first load.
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
        <Notification resolve={resolve} />
      </Suspense>
    </>
  );
};

export { Outlet };
