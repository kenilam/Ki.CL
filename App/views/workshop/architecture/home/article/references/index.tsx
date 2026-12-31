import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Links } from './links';

const References: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.references.title')}>
      <Links />
    </Section>
  );
};

export { References };
