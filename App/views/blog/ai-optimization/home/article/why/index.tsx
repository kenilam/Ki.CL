import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';
import { Demo } from './demo';

const Why: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='why'>
      <Paragraph>{t('article.why.app')}</Paragraph>
      <Paragraph>{t('article.why.check')}</Paragraph>
      <Paragraph>{t('article.why.steps')}</Paragraph>
      <Demo />
      <Paragraph>{t('article.why.gate')}</Paragraph>
      <Paragraph>{t('article.why.google')}</Paragraph>
    </Section>
  );
};

export { Why };
