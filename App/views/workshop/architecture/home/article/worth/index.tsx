import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Teams } from './teams';

const Worth: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.worth.title')}>
      <Passage>{t('article.worth.problem')}</Passage>
      <Passage>{t('article.worth.this_site')}</Passage>
      <Passage>{t('article.worth.reason')}</Passage>
      <Teams />
      <Passage>{t('article.worth.size')}</Passage>
      <Passage>{t('article.worth.keep')}</Passage>
    </Section>
  );
};

export { Worth };
