import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Orders } from './orders';

const Failure: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.failure.title')}>
      <Passage>{t('article.failure.required')}</Passage>
      <Passage>{t('article.failure.optional')}</Passage>
      <Passage>{t('article.failure.release')}</Passage>
      <Orders />
      <Passage>{t('article.failure.public')}</Passage>
    </Section>
  );
};

export { Failure };
