import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Paragraphs } from './paragraphs';

const Types: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.types.title')}>
      <Paragraphs />
    </Section>
  );
};

export { Types };
