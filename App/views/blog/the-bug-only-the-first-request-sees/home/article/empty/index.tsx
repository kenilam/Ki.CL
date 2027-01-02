import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/the-bug-only-the-first-request-sees/home/article/context';

const Empty: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='empty'>
      <Paragraph>{t('article.empty.fallback')}</Paragraph>
      <Paragraph>{t('article.empty.instances')}</Paragraph>
    </Section>
  );
};

export { Empty };
