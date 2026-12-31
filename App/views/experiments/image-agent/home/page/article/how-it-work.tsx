import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

/** How it works: what to write, and what the agent does with it. */
const HowItWorks: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  return (
    <Section is='h3' title={t('article.how_it_works.title')}>
      <Passage>{t('article.how_it_works.describe')}</Passage>
      <Passage>{t('article.how_it_works.follow_up')}</Passage>
      <Passage>{t('article.how_it_works.limits')}</Passage>
    </Section>
  );
};

export { HowItWorks };
