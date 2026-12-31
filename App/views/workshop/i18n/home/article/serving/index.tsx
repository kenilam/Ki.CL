import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Paragraphs } from './paragraphs';

const Serving: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.serving.title')}>
      <Paragraphs />
    </Section>
  );
};

export { Serving };
