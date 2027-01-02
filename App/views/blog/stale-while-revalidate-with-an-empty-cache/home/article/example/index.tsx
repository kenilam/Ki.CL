import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';

const Example: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='example'>
      <Paragraph>{t('article.example.languages')}</Paragraph>
      <Paragraph>{t('article.example.found')}</Paragraph>
      <Paragraph>{t('article.example.readers')}</Paragraph>
    </Section>
  );
};

export { Example };
