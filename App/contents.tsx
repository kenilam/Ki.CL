import React, { Suspense, lazy, type PropsWithChildren } from 'react';

// I18n
import { ready } from '@/language';

// Env
import { useEnvContext } from '@/env/client';

// LocalStorage
import { LocalStorageProvider } from '@/local-storage';

// Components
import { Spinner } from 'design/components';

// View
import { Views as View } from '@/views';
import { resolve } from '@/views/resolve';

const Provider = lazy(async () => {
  // The words outside any route, and the provider every page tells the visitor through, load under the same spinner as the API's.
  const [api, notification] = await Promise.all([
    import('api/client'),
    import('notification'),
    ready(),
  ]);

  return {
    default: ({ children }: PropsWithChildren) => {
      return (
        <api.Provider>
          <notification.NotificationProvider resolve={resolve}>
            {children}
          </notification.NotificationProvider>
        </api.Provider>
      );
    },
  };
});

const Contents: React.FunctionComponent = () => {
  const { loading } = useEnvContext();

  if (loading) {
    return <Spinner />;
  }

  return (
    <Suspense fallback={<Spinner />}>
      {/* The session starts in `@/session`, at the root route. */}
      <Provider>
        <LocalStorageProvider>
          <View />
        </LocalStorageProvider>
      </Provider>
    </Suspense>
  );
};

export { Contents };
