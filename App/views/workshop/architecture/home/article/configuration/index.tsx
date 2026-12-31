import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Api } from './api';
import { Design } from './design';
import { Host } from './host';

const Configuration: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.config.title')}>
      <Host />
      <Design />
      <Api />
    </Section>
  );
};

export { Configuration };
