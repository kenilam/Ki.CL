import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

/** Asking before drawing: what a picture needs, and the cap on questions. */
const Asking: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  return (
    <Section is='h3' title={t('article.asking.title')}>
      <Passage>{t('article.asking.enough')}</Passage>
      <Passage>{t('article.asking.needs')}</Passage>
      <Passage>{t('article.asking.answers')}</Passage>
      <Passage>{t('article.asking.cap')}</Passage>
      <Passage>{t('article.asking.brief')}</Passage>
      <Passage>{t('article.asking.pipeline')}</Passage>
    </Section>
  );
};

export { Asking };
