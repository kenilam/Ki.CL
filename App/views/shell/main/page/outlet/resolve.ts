import type React from 'react';

// Remotes
import type { Notification } from 'notification';

// Routes
import { NOTICES } from '@/views/routes';

type Resolve = React.ComponentProps<typeof Notification>['resolve'];

// A notice's source is `<collection>/<id>`, and its path is relative to that sender's page on this site.
const resolve: Resolve = ({ path, source }) => {
  const page = NOTICES.get(source.split('/')[0]);

  if (!page) {
    return undefined;
  }

  return path === '/' ? page : `${page}${path}`;
};

export { resolve };
