import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';
import { Demo } from './demo';

const Got: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='got'>
      <Paragraph>{t('article.got.asked')}</Paragraph>
      <Paragraph>{t('article.got.spinner')}</Paragraph>
      <Paragraph>{t('article.got.status')}</Paragraph>
      <Demo />
      <Paragraph>{t('article.got.person')}</Paragraph>
    </Section>
  );
};

export { Got };
