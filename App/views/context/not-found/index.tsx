import React from 'react';

// Status
import { Status404 } from 'design/status';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { DocumentTitle } from '@/views/context';

const NotFound: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <>
      <DocumentTitle>{t('title', { context: 'not_found' })}</DocumentTitle>
      <Status404 />
    </>
  );
};

export { NotFound };
