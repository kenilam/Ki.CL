import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/the-bug-only-the-first-request-sees/home/article/context';

const Example: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='example'>
      <Paragraph>{t('article.example.languages')}</Paragraph>
      <Paragraph>{t('article.example.found')}</Paragraph>
      <Paragraph>{t('article.example.hidden')}</Paragraph>
    </Section>
  );
};

export { Example };
