import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Entry } from './entry';
import { Files } from './files';

const Build: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Section is='h2' title={t('article.build.title')}>
      <Passage>{t('article.build.intro')}</Passage>
      <Files />
      <Passage>{t('article.build.compressed')}</Passage>
      <Entry />
    </Section>
  );
};

export { Build };
