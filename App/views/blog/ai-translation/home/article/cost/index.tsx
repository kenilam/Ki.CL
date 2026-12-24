import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';
import { Points } from './points';

const Cost: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='cost'>
      <Paragraph>{t('article.cost.rows')}</Paragraph>
      <Points />
      <Paragraph>{t('article.cost.free')}</Paragraph>
      <Paragraph>{t('article.cost.paid')}</Paragraph>
    </Section>
  );
};

export { Cost };
