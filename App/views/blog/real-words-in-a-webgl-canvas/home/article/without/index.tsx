import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/real-words-in-a-webgl-canvas/home/article/context';

const Without: React.FunctionComponent = () => {
  const { t } = useTranslation('webgl-words');

  return (
    <Section id='without'>
      <Paragraph>{t('article.without.support')}</Paragraph>
      <Paragraph>{t('article.without.overlay')}</Paragraph>
      <Paragraph>{t('article.without.cost')}</Paragraph>
    </Section>
  );
};

export { Without };
