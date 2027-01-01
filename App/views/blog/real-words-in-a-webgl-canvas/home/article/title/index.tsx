import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/real-words-in-a-webgl-canvas/home/article/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('webgl-words');

  return (
    <Section id='title'>
      <Paragraph>{t('article.title.story')}</Paragraph>
      <Paragraph>{t('article.title.pixels')}</Paragraph>
      <Paragraph>{t('article.title.copies')}</Paragraph>
    </Section>
  );
};

export { Title };
