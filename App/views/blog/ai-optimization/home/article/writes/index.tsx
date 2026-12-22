import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';
import { Demo } from './demo';

const Writes: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='writes'>
      <Paragraph>{t('article.writes.head')}</Paragraph>
      <Paragraph>{t('article.writes.outline')}</Paragraph>
      <Paragraph>{t('article.writes.one')}</Paragraph>
      <Paragraph>{t('article.writes.markdown')}</Paragraph>
      <Demo />
    </Section>
  );
};

export { Writes };
