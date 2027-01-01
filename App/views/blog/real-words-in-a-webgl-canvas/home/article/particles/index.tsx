import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/real-words-in-a-webgl-canvas/home/article/context';

const Particles: React.FunctionComponent = () => {
  const { t } = useTranslation('webgl-words');

  return (
    <Section id='particles'>
      <Paragraph>{t('article.particles.home')}</Paragraph>
      <Paragraph>{t('article.particles.gravity')}</Paragraph>
      <Paragraph>{t('article.particles.heading')}</Paragraph>
    </Section>
  );
};

export { Particles };
