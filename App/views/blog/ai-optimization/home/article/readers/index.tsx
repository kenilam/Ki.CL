import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-optimization/home/article/context';

const Readers: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Section id='readers'>
      <Paragraph>{t('article.readers.only')}</Paragraph>
      <Paragraph>{t('article.readers.names')}</Paragraph>
      <Paragraph>{t('article.readers.search')}</Paragraph>
      <Paragraph>{t('article.readers.model')}</Paragraph>
      <Paragraph>{t('article.readers.assistant')}</Paragraph>
      <Paragraph>{t('article.readers.all')}</Paragraph>
      <Paragraph>{t('article.readers.found')}</Paragraph>
    </Section>
  );
};

export { Readers };
