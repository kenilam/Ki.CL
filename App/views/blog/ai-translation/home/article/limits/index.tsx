import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';

const Limits: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='limits'>
      <Paragraph>{t('article.limits.review')}</Paragraph>
      <Paragraph>{t('article.limits.search')}</Paragraph>
    </Section>
  );
};

export { Limits };
