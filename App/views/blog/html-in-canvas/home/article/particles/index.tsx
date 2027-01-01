import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/html-in-canvas/home/article/context';

const Particles: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='particles'>
      <Paragraph>{t('article.particles.example')}</Paragraph>
      <Paragraph>{t('article.particles.pixels')}</Paragraph>
      <Paragraph>{t('article.particles.stays')}</Paragraph>
    </Section>
  );
};

export { Particles };
