import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

const WhereItStarted: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'where_it_started' })}>
      <Passage>{t('article.where_it_started.p1')}</Passage>
      <Passage>{t('article.where_it_started.p2')}</Passage>
    </Section>
  );
};

export { WhereItStarted };
