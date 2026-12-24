import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';
import { Points } from './points';

const Model: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='model'>
      <Paragraph>{t('article.model.request')}</Paragraph>
      <Paragraph>{t('article.model.untouched')}</Paragraph>
      <Paragraph>{t('article.model.special')}</Paragraph>
      <Points />
    </Section>
  );
};

export { Model };
