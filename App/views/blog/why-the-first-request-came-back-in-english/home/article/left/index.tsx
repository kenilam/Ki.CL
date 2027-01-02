import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/article/context';

const Left: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='left'>
      <Paragraph>{t('article.left.cacheable')}</Paragraph>
      <Paragraph>{t('article.left.headers')}</Paragraph>
    </Section>
  );
};

export { Left };
