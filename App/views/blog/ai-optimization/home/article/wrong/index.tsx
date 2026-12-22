import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';
import { Demo } from './demo';

const Wrong: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='wrong'>
      <Paragraph>{t('article.wrong.everyone')}</Paragraph>
      <Paragraph>{t('article.wrong.replaced')}</Paragraph>
      <Paragraph>{t('article.wrong.beside')}</Paragraph>
      <Paragraph>{t('article.wrong.three')}</Paragraph>
      <Demo />
    </Section>
  );
};

export { Wrong };
