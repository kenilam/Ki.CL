import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

const Quota: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'quota' })}>
      <Passage>{t('article.quota.p1')}</Passage>
      <Passage>{t('article.quota.p2')}</Passage>
      <Passage>{t('article.quota.p3')}</Passage>
    </Section>
  );
};

export { Quota };
