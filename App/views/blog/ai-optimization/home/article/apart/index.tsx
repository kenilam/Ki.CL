import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';

const Apart: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='apart'>
      <Paragraph>{t('article.apart.own')}</Paragraph>
      <Paragraph>{t('article.apart.missing')}</Paragraph>
      <Paragraph>{t('article.apart.data')}</Paragraph>
      <Paragraph>{t('article.apart.language')}</Paragraph>
    </Section>
  );
};

export { Apart };
