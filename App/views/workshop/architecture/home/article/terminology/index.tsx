import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Terms } from './terms';

const Terminology: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.terms.title')}>
      <Passage>{t('article.terms.intro')}</Passage>
      <Terms />
    </Section>
  );
};

export { Terminology };
