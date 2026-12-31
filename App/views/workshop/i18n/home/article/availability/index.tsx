import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Paragraphs } from './paragraphs';
import { Release } from './release';

const Availability: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.availability.title')}>
      <Paragraphs />
      <Release />
    </Section>
  );
};

export { Availability };
