import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

const TuningTheReviewer: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'tuning_the_reviewer' })}>
      <Passage>{t('article.tuning_the_reviewer.p1')}</Passage>
      <Passage>{t('article.tuning_the_reviewer.p2')}</Passage>
      <Passage>{t('article.tuning_the_reviewer.p3')}</Passage>
      <Passage>{t('article.tuning_the_reviewer.p4')}</Passage>
    </Section>
  );
};

export { TuningTheReviewer };
