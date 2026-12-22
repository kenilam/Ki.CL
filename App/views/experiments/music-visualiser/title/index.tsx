import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return <DocumentTitle>{t('experiment')}</DocumentTitle>;
};

export { Title };
