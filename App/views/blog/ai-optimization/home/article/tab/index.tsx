import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';

const Tab: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='tab'>
      <Paragraph>{t('article.tab.replaced')}</Paragraph>
      <Paragraph>{t('article.tab.crawler')}</Paragraph>
      <Paragraph>{t('article.tab.same')}</Paragraph>
    </Section>
  );
};

export { Tab };
