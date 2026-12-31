import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/gradient-text-over-a-canvas/home/article/context';

const Limits: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='limits'>
      <Paragraph>{t('article.limits.pale')}</Paragraph>
      <Paragraph>{t('article.limits.plain')}</Paragraph>
      <Paragraph>{t('article.limits.tested')}</Paragraph>
    </Section>
  );
};

export { Limits };
