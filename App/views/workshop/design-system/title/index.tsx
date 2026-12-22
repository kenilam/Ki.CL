import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return <DocumentTitle>{t('design_system')}</DocumentTitle>;
};

export { Title };
