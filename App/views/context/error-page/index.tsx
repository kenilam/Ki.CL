import React from 'react';

// Status
import { ErrorElement } from 'design/status';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { DocumentTitle } from '@/views/context';

const ErrorPage: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <>
      <DocumentTitle>{t('title', { context: 'error' })}</DocumentTitle>
      <ErrorElement />
    </>
  );
};

export { ErrorPage };
