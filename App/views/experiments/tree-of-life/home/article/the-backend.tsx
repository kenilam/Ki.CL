import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

const TheBackend: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'the_backend' })}>
      <Passage>{t('article.the_backend.p1')}</Passage>
      <Passage>{t('article.the_backend.p2')}</Passage>
      <Passage>{t('article.the_backend.p3')}</Passage>
    </Section>
  );
};

export { TheBackend };
