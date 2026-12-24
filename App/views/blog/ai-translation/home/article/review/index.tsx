import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';

const Review: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='review'>
      <Paragraph>{t('article.review.reads')}</Paragraph>
      <Paragraph>{t('article.review.passes')}</Paragraph>
      <Paragraph>{t('article.review.copy')}</Paragraph>
      <Paragraph>{t('article.review.fixes')}</Paragraph>
      <Paragraph>{t('article.review.tested')}</Paragraph>
    </Section>
  );
};

export { Review };
