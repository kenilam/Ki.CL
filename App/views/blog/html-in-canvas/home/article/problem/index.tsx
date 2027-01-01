import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/html-in-canvas/home/article/context';

const Problem: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='problem'>
      <Paragraph>{t('article.problem.pixels')}</Paragraph>
      <Paragraph>{t('article.problem.layout')}</Paragraph>
      <Paragraph>{t('article.problem.proposal')}</Paragraph>
    </Section>
  );
};

export { Problem };
