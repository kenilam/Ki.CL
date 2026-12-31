import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/gradient-text-over-a-canvas/home/article/context';

const Problem: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='problem'>
      <Paragraph>{t('article.problem.where')}</Paragraph>
      <Paragraph>{t('article.problem.box')}</Paragraph>
    </Section>
  );
};

export { Problem };
